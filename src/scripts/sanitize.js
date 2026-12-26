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
 * Pattern matching technical identifiers, handles, CLI flags, file extensions,
 * shortcuts, approximate numbers, and multi-word Latin phrases inside Arabic RTL text
 * so UAX #9 never inverts leading symbols (@, --, ., ~, %) or glues Arabic "و" to trailing digits.
 */
const BIDI_TECH_TOKEN_RE =
  /(?:@[A-Za-z0-9_.-]+|--[A-Za-z0-9][A-Za-z0-9_-]*|%[A-Z0-9_]+%|~?\d+(?:\.\d+)?\s?(?:ms|KiB|MiB)|\.[A-Za-z0-9][A-Za-z0-9_./-]*|(?:Ctrl|Alt|Shift)\+[A-Za-z0-9+]+|[A-Za-z][A-Za-z0-9_./+-]*(?:\s+(?:[A-Za-z0-9][A-Za-z0-9_./+-]*|\d+(?:\.\d+)?))*)/g;

/**
 * Isolate technical LTR tokens inside Arabic plain text using Unicode LRI/PDI
 * (U+2066 .. U+2069) for safe rendering in textContent nodes.
 */
export function isolateBidiPlainText(text, lang) {
  const str = String(text);
  if (lang !== "ar") return str;
  return str.replace(BIDI_TECH_TOKEN_RE, (match) => `\u2066${match}\u2069`);
}

/**
 * Escape text for HTML and wrap embedded LTR technical tokens in <bdi dir="ltr">
 * when rendering Arabic RTL prose so symbols and Latin runs never reorder awkwardly.
 */
export function renderBidiHtml(text, lang) {
  const str = String(text);
  if (lang !== "ar") return escapeHtml(str);

  let out = "";
  let lastIndex = 0;
  for (const match of str.matchAll(BIDI_TECH_TOKEN_RE)) {
    const idx = match.index ?? 0;
    if (idx > lastIndex) {
      out += escapeHtml(str.slice(lastIndex, idx));
    }
    out += `<bdi dir="ltr">${escapeHtml(match[0])}</bdi>`;
    lastIndex = idx + match[0].length;
  }
  if (lastIndex < str.length) {
    out += escapeHtml(str.slice(lastIndex));
  }
  return out;
}
