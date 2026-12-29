#!/usr/bin/env bash
# Re-encodes the real product screenshots / demo GIFs into web derivatives.
# Originals live outside the repo (default /home/antigravity/media-src/<repo>/),
# fetched from raw.githubusercontent.com/byahmadammar/<repo>/main/docs/screenshots/.
# Needs: ffmpeg, cwebp (webp), avifenc (libavif-bin).
set -euo pipefail
SRC="${MEDIA_SRC:-/home/antigravity/media-src}"
OUT="$(cd "$(dirname "$0")/../.." && pwd)/src/assets/screenshots"
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
WIDTHS=(640 1280 1920)

slug() { local b; b="$(basename "$1")"; b="${b%.*}"; echo "$b" | tr '_' '-' | tr 'A-Z' 'a-z'; }

encode_still() { # $1 src png/frame, $2 out dir, $3 base name
  local src="$1" dir="$2" base="$3" w native
  native="$(ffprobe -v error -select_streams v:0 -show_entries stream=width -of csv=p=0 "$src")"
  local list=()
  for w in "${WIDTHS[@]}"; do (( w < native )) && list+=("$w"); done
  list+=("$native") # largest = native width, never upscaled
  for w in "${list[@]}"; do
    local png="$TMP/$base-$w.png"
    ffmpeg -v error -y -i "$src" -vf "scale=$w:-2:flags=lanczos,format=rgb24" -frames:v 1 "$png"
    cwebp -quiet -q 78 -m 6 -sharp_yuv "$png" -o "$dir/$base-$w.webp"
    avifenc -j all -s 4 -q 55 --yuv 420 "$png" "$dir/$base-$w.avif" >/dev/null
  done
}

for repo in aegisfiles buildreap clipaegis; do
  mkdir -p "$OUT/$repo"
  for f in "$SRC/$repo"/*.png; do
    encode_still "$f" "$OUT/$repo" "$(slug "$f")"
  done
  for g in "$SRC/$repo"/*.gif; do
    base="$(slug "$g")"
    vf="scale=trunc(iw/2)*2:trunc(ih/2)*2:flags=lanczos,format=yuv420p"
    ffmpeg -v error -y -i "$g" -an -fps_mode vfr -vf "$vf" -c:v libx264 -preset veryslow -crf 28 \
      -profile:v high -movflags +faststart "$OUT/$repo/$base.mp4"
    ffmpeg -v error -y -i "$g" -an -fps_mode vfr -vf "$vf" -c:v libvpx-vp9 -crf 38 -b:v 0 \
      -row-mt 1 -deadline good -cpu-used 1 "$OUT/$repo/$base.webm"
    # Poster: frame index from POSTER_<repo> (chosen by eye), default middle frame.
    var="POSTER_${repo}"; idx="${!var:-0}"
    ffmpeg -v error -y -i "$g" -vf "select=eq(n\,$idx)" -frames:v 1 "$TMP/$base-poster.png"
    encode_still "$TMP/$base-poster.png" "$OUT/$repo" "$base-poster"
  done
done
echo "done -> $OUT"
