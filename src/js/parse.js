export default function parse(str) {
  const trimmed = str.trim();

  const hasOpening = trimmed.startsWith('[');
  const hasClosing = trimmed.endsWith(']');

  if ((hasOpening && !hasClosing) || (!hasOpening && hasClosing)) {
    throw new Error('Invalid format');
  }

  const rect = str
    .replace(/[\[\]]/g, '')
    .trim()
    .split(',');
  if (rect.length === 2 && !isNaN(rect[0]) && !isNaN(rect[1])) {
    return [rect[0].trim(), rect[1].trim()];
  }
  throw new Error('Invalid format');
}
