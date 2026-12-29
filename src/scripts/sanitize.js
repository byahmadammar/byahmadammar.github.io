/**
 * Shared Client-Side Escaping, URL Allowlisting & Arabic BiDi Isolation Helpers
 */

export function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/**
 * Validate external URLs against an explicit http(s) scheme allowlist.
 * Returns null if the URL is invalid or uses a disallowed scheme (e.g. javascript:).
 */
export function safeHttpUrl(raw) {
  if (!raw || typeof raw !== "string") return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.href;
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Pattern matching technical identifiers, handles, Rust attributes, CLI flags,
 * file extensions, shortcuts, approximate numbers, and multi-word Latin phrases
 * inside Arabic RTL text so UAX #9 never inverts leading symbols (@, --, ., +, ~, %)
 * and NEVER consumes trailing sentence punctuation (.,:;!?) into an LTR run.
 */
const LATIN_WORD = String.raw`[A-Za-z\u00C0-\u024F][A-Za-z\u00C0-\u024F0-9_]*(?:[./&+-][A-Za-z\u00C0-\u024F0-9_]+)*(?:\([A-Za-z0-9_]+\))?\/?`;
const CONTINUATION_ATOM = String.raw`(?:${LATIN_WORD}|\d+(?:[./-]\d+)*|\([A-Za-z0-9_+-]+\))`;

const BIDI_TECH_TOKEN_RE = new RegExp(
  [
    // @handles (no trailing punctuation)
    String.raw`@[A-Za-z0-9_]+(?:[.-][A-Za-z0-9_]+)*`,
    // Rust inner attributes e.g. #![forbid(unsafe_code)]
    String.raw`#!\[[A-Za-z0-9_()]+\]`,
    // Long CLI flags e.g. --stdin, --ce-doctor, --allow-exec
    String.raw`--[A-Za-z0-9]+(?:[-_][A-Za-z0-9]+)*`,
    // Plus-prefixed flags e.g. +crt-static
    String.raw`\+[A-Za-z][A-Za-z0-9_-]*(?:[.-][A-Za-z0-9_-]+)*`,
    // Windows environment variables e.g. %APPDATA%
    String.raw`%[A-Z0-9_]+%`,
    // Leading-dot file extensions / paired extensions e.g. .prproj, .rnj v2, .lnk/.url, .reg
    String.raw`\.[A-Za-z0-9][A-Za-z0-9_-]*(?:\/\.[A-Za-z0-9_-]+|[./][A-Za-z0-9_-]+)*(?:\s+v\d+(?:\.\d+)*)?`,
    // Signed / approximate numbers with technical units or % e.g. 9.52 ms, -97.1%
    String.raw`[~+-]?\d+(?:[.,]\d+)?(?:\s?(?:ms|KiB|MiB|GiB|KB|MB|GB|%))`,
    // Keyboard shortcuts e.g. Ctrl+Shift+R, Alt+V
    String.raw`(?:Ctrl|Alt|Shift)\+[A-Za-z0-9]+(?:\+[A-Za-z0-9]+)*`,
    // Single or multi-word Latin/tech phrases (never swallowing trailing .,:;!?)
    String.raw`${LATIN_WORD}(?:\s+${CONTINUATION_ATOM})*`,
  ].join("|"),
  "g"
);

/**
 * Determine whether a single non-whitespace technical token should stay atomic
 * (nowrap via .bidi-token) so hyphenated/versioned tokens like AES-256-GCM,
 * Static-CRT, SHA-256, or v1.3.2 never split awkwardly across lines, while
 * keeping long slugs (>20 chars) wrappable for 320px viewports and preserving
 * plain <bdi dir="ltr"> for simple tokens like --stdin, .prproj, and @handle.
 */
function isAtomicCompoundToken(token) {
  if (!token || /\s/.test(token) || token.length < 2 || token.length > 20) {
    return false;
  }
  if (/[A-Za-z0-9][-/.+]+[A-Za-z0-9]/.test(token)) return true;
  if (/[A-Za-z]/.test(token) && /\d/.test(token)) return true;
  return false;
}

/**
 * Format an LTR run inside Arabic HTML:
 * - Single-word atomic compound tokens render as <bdi class="bidi-token" dir="ltr">...</bdi>
 * - Multi-word Latin phrases render as <bdi dir="ltr">...</bdi> with inner
 *   <span class="bidi-token"> around any embedded compound tokens (e.g. AegisFiles v1.3.2)
 * - Other single tokens render as <bdi dir="ltr">...</bdi>
 */
function formatBidiMatch(token) {
  if (isAtomicCompoundToken(token)) {
    return `<bdi class="bidi-token" dir="ltr">${escapeHtml(token)}</bdi>`;
  }
  if (/\s/.test(token)) {
    const inner = token
      .split(/(\s+)/)
      .map((part) => {
        if (!part || /^\s+$/.test(part)) return escapeHtml(part);
        return isAtomicCompoundToken(part)
          ? `<span class="bidi-token">${escapeHtml(part)}</span>`
          : escapeHtml(part);
      })
      .join("");
    return `<bdi dir="ltr">${inner}</bdi>`;
  }
  return `<bdi dir="ltr">${escapeHtml(token)}</bdi>`;
}

/**
 * Isolate technical LTR tokens inside Arabic plain text using Unicode LRI/PDI
 * (U+2066 .. U+2069) for safe rendering in textContent nodes.
 */
export function isolateBidiPlainText(text, lang) {
  const str = String(text);
  if (lang !== "ar") return str;
  return str.replace(BIDI_TECH_TOKEN_RE, (match) => `\u2066${match}\u2069`);
}

const EMBEDDED_ARABIC_RUN_RE = /[\u0600-\u06FF]+(?:[\/\s]+[\u0600-\u06FF]+)*/g;

function renderLtrWithArabicBidi(str) {
  if (!/[\u0600-\u06FF]/.test(str)) return escapeHtml(str);
  let out = "";
  let lastIndex = 0;
  for (const match of str.matchAll(EMBEDDED_ARABIC_RUN_RE)) {
    const idx = match.index ?? 0;
    if (idx > lastIndex) {
      out += escapeHtml(str.slice(lastIndex, idx));
    }
    out += `<bdi lang="ar" dir="rtl">${escapeHtml(match[0])}</bdi>`;
    lastIndex = idx + match[0].length;
  }
  if (lastIndex < str.length) {
    out += escapeHtml(str.slice(lastIndex));
  }
  return out;
}

/**
 * Escape text for HTML and wrap embedded opposite-direction runs in <bdi>:
 * - In Arabic RTL prose: wraps embedded LTR technical tokens in <bdi dir="ltr">.
 * - In English LTR prose: wraps embedded Arabic runs in <bdi lang="ar" dir="rtl">
 *   so adjacent Arabic letters (e.g. "ا, ة") never merge across neutral commas.
 */
export function renderBidiHtml(text, lang) {
  const str = String(text);
  if (lang !== "ar") return renderLtrWithArabicBidi(str);

  let out = "";
  let lastIndex = 0;
  for (const match of str.matchAll(BIDI_TECH_TOKEN_RE)) {
    const idx = match.index ?? 0;
    if (idx > lastIndex) {
      out += escapeHtml(str.slice(lastIndex, idx));
    }
    out += formatBidiMatch(match[0]);
    lastIndex = idx + match[0].length;
  }
  if (lastIndex < str.length) {
    out += escapeHtml(str.slice(lastIndex));
  }
  return out;
}
