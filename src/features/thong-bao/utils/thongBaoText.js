export default function toPlainText(value) {
  if (value === null || value === undefined) {
    return '';
  }
  const text = String(value);
  if (typeof DOMParser === 'undefined') {
    return text
      .replace(/<[^>]*>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }
  const doc = new DOMParser().parseFromString(text, 'text/html');
  return (doc.body.textContent || '').replace(/\s+/g, ' ').trim();
}
