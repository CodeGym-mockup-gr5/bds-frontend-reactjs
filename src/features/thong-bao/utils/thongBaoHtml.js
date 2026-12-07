import DOMPurify from 'dompurify';
import { toEditorHtml } from './thongBaoText';

export const THONG_BAO_ALLOWED_TAGS = [
  'p',
  'br',
  'strong',
  'b',
  'em',
  'i',
  'u',
  's',
  'h2',
  'h3',
  'ul',
  'ol',
  'li',
  'blockquote',
  'a',
  'img',
];

const ALLOWED_ATTR = ['href', 'src', 'alt', 'target', 'rel'];
const ALLOWED_URI_REGEXP = /^(?:https?:|mailto:)/i;
const IMAGE_HOST = 'res.cloudinary.com';

export function isAllowedImageUrl(src) {
  try {
    const url = new URL(src);
    return url.protocol === 'https:' && url.hostname === IMAGE_HOST;
  } catch {
    return false;
  }
}

let purifier = null;

function getPurifier() {
  if (purifier) return purifier;
  purifier = DOMPurify(window);
  purifier.addHook('afterSanitizeAttributes', (node) => {
    if (node.nodeName === 'A') {
      if (node.hasAttribute('href')) {
        node.setAttribute('target', '_blank');
        node.setAttribute('rel', 'noopener noreferrer');
      } else {
        node.removeAttribute('target');
        node.removeAttribute('rel');
      }
    }
    if (node.nodeName === 'IMG') {
      node.removeAttribute('target');
      node.removeAttribute('rel');
      if (!isAllowedImageUrl(node.getAttribute('src'))) {
        node.parentNode?.removeChild(node);
      }
    }
  });
  return purifier;
}

export default function sanitizeThongBaoHtml(value) {
  const html = toEditorHtml(value);
  if (!html) return '';
  return getPurifier().sanitize(html, {
    ALLOWED_TAGS: THONG_BAO_ALLOWED_TAGS,
    ALLOWED_ATTR,
    ALLOWED_URI_REGEXP,
  });
}
