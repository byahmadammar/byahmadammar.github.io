#!/usr/bin/env bash
# Re-encodes the real product screenshots / demo GIFs into web derivatives across all 8 tools.
# Originals live outside the repo (default /home/antigravity/media-src-r13/<repo>/),
# fetched from raw.githubusercontent.com/byahmadammar/<repo>/main/docs/screenshots/.
# Needs: ffmpeg, cwebp (webp), avifenc (libavif-bin).
set -euo pipefail
shopt -s nullglob
SRC="${MEDIA_SRC:-/home/antigravity/media-src-r13}"
OUT="$(cd "$(dirname "$0")/../.." && pwd)/src/assets/screenshots"
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
JOBS="${ENCODE_JOBS:-6}"

REPOS=(aegisfiles buildreap clipaegis agentscrub projmedic persistwatch netledger installdiff)

slug() { local b; b="$(basename "$1")"; b="${b%.*}"; echo "$b" | tr '_' '-' | tr 'A-Z' 'a-z'; }

encode_still() { # $1 src png/frame, $2 out dir, $3 base name
  local src="$1" dir="$2" base="$3" w dims_csv native_w native_h cap top tag
  tag="$(basename "$dir")-$base"
  dims_csv="$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0 "$src" | head -n1)"
  native_w="${dims_csv%,*}"
  native_h="${dims_csv#*,}"
  cap=1920
  (( native_h > native_w )) && cap=1600
  top=$(( native_w < cap ? native_w : cap ))
  local list=()
  for w in 640 1280; do
    (( w < top )) && list+=("$w")
  done
  list+=("$top") # largest = min(native_w, cap), never upscaled
  for w in "${list[@]}"; do
    local out_webp="$dir/$base-$w.webp"
    local out_avif="$dir/$base-$w.avif"
    if [[ "${FORCE_ENCODE:-0}" != "1" && -s "$out_webp" && -s "$out_avif" ]]; then
      continue
    fi
    local png="$TMP/$tag-$w.png"
    local tmp_webp="$TMP/$tag-$w.webp"
    local tmp_avif="$TMP/$tag-$w.avif"
    ffmpeg -v error -y -i "$src" -vf "scale=$w:-2:flags=lanczos,format=rgb24" -frames:v 1 "$png"
    cwebp -quiet -q 78 -m 6 -sharp_yuv "$png" -o "$tmp_webp"
    avifenc -j 4 -s 5 -q 55 --yuv 420 "$png" "$tmp_avif" >/dev/null
    mv -f "$tmp_webp" "$out_webp"
    mv -f "$tmp_avif" "$out_avif"
  done
}

running=0
for repo in "${REPOS[@]}"; do
  mkdir -p "$OUT/$repo"
  for f in "$SRC/$repo"/*.png; do
    encode_still "$f" "$OUT/$repo" "$(slug "$f")" &
    running=$(( running + 1 ))
    if (( running >= JOBS )); then
      wait -n
      running=$(( running - 1 ))
    fi
  done
  for g in "$SRC/$repo"/*.gif; do
    base="$(slug "$g")"
    if [[ "${REENCODE_GIFS:-0}" != "1" && -s "$OUT/$repo/$base.mp4" && -s "$OUT/$repo/$base.webm" ]]; then
      continue
    fi
    vf="scale=trunc(iw/2)*2:trunc(ih/2)*2:flags=lanczos,format=yuv420p"
    ffmpeg -v error -y -i "$g" -an -fps_mode vfr -vf "$vf" -c:v libx264 -preset veryslow -crf 28 \
      -profile:v high -movflags +faststart "$OUT/$repo/$base.mp4"
    ffmpeg -v error -y -i "$g" -an -fps_mode vfr -vf "$vf" -c:v libvpx-vp9 -crf 38 -b:v 0 \
      -row-mt 1 -deadline good -cpu-used 1 "$OUT/$repo/$base.webm"
    var="POSTER_${repo}"; idx="${!var:-0}"
    ffmpeg -v error -y -i "$g" -vf "select=eq(n\,$idx)" -frames:v 1 "$TMP/$repo-$base-poster.png"
    encode_still "$TMP/$repo-$base-poster.png" "$OUT/$repo" "$base-poster"
  done
done
wait
echo "done -> $OUT"
