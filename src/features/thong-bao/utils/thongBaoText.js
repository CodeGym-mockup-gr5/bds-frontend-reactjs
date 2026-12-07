const HTML_TAG_PATTERN = /<\/?[a-z][a-z0-9]*(?:\s[^<>]*)?\/?>/i;

const BLOCK_END_PATTERN = /<\/(?:p|h2|h3|li|blockquote)>|<br\s*\/?>/gi;

const HTML_ESCAPES = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => HTML_ESCAPES[char]);
}

export function hasHtmlTag(value) {
  return HTML_TAG_PATTERN.test(String(value ?? ''));
}

export function toEditorHtml(value) {
  if (value === null || value === undefined || value === '') {
    return '';
  }
  const text = String(value);
  if (hasHtmlTag(text)) {
    return text;
  }
  return text
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map((line) => `<p>${escapeHtml(line)}</p>`)
    .join('');
}

export default function toPlainText(value) {
  if (value === null || value === undefined) {
    return '';
  }
  const text = String(value).replace(BLOCK_END_PATTERN, '$& ');
  if (typeof DOMParser === 'undefined') {
    return text
      .replace(/<[^>]*>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }
  const doc = new DOMParser().parseFromString(text, 'text/html');
  return (doc.body.textContent || '').replace(/\s+/g, ' ').trim();
}

export function getTomTat(item) {
  return item?.tomTat || toPlainText(item?.noiDung);
}

export function hasImageTag(value) {
  return /<img\b/i.test(String(value ?? ''));
}
