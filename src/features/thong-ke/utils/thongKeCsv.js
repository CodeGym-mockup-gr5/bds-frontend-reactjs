const BOM = String.fromCharCode(0xfeff);
const FORMULA_PREFIX = /^([=+@\t\r]|-(?!\d))/;

function escapeCell(value) {
  if (value === null || value === undefined) {
    return '';
  }
  let text = String(value);
  if (typeof value === 'string' && FORMULA_PREFIX.test(text)) {
    text = `'${text}`;
  }
  return /["\t\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

export function buildCsv(sections) {
  const rows = sections.flatMap((section, index) => [
    ...(index > 0 ? [[]] : []),
    [section.title],
    ...section.rows,
  ]);
  return `${BOM}${rows.map((row) => row.map(escapeCell).join('\t')).join('\r\n')}`;
}

export function encodeUtf16Le(text) {
  const bytes = new Uint8Array(text.length * 2);
  for (let index = 0; index < text.length; index += 1) {
    const code = text.charCodeAt(index);
    bytes[index * 2] = code % 256;
    bytes[index * 2 + 1] = Math.floor(code / 256);
  }
  return bytes;
}

export function downloadCsv(fileName, content) {
  const url = URL.createObjectURL(
    new Blob([encodeUtf16Le(content)], { type: 'text/csv;charset=utf-16le' }),
  );
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
