import DOMPurify from 'dompurify';

export const MAX_THONG_BAO_CONTENT_LENGTH = 50000;
export const MAX_THONG_BAO_IMAGE_SIZE = 5 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export function validateThongBaoImageFile(file) {
  if (!file) return 'Vui lòng chọn tệp hình ảnh';
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return 'Chỉ hỗ trợ định dạng ảnh JPG, PNG hoặc WEBP';
  }
  if (file.size > MAX_THONG_BAO_IMAGE_SIZE) {
    return 'Dung lượng ảnh tối đa 5MB';
  }
  return '';
}

export function decodeEscapedHtml(rawHtml) {
  if (typeof rawHtml !== 'string' || !rawHtml) return '';
  if (!rawHtml.includes('&lt;') && !rawHtml.includes('&gt;')) return rawHtml;
  const textarea = document.createElement('textarea');
  textarea.innerHTML = rawHtml;
  return textarea.value;
}

function normalizeQuillHtml(html) {
  if (!html || typeof document === 'undefined') return html;
  const wrapper = document.createElement('div');
  wrapper.innerHTML = html;

  Array.from(wrapper.querySelectorAll('ol')).forEach((ol) => {
    const items = Array.from(ol.children).filter((el) => el.tagName === 'LI');
    if (items.length > 0 && items.every((li) => li.getAttribute('data-list') === 'bullet')) {
      const ul = document.createElement('ul');
      items.forEach((li) => {
        li.removeAttribute('data-list');
        ul.appendChild(li);
      });
      ol.replaceWith(ul);
    }
  });

  Array.from(wrapper.querySelectorAll('a')).forEach((anchor) => {
    anchor.setAttribute('rel', 'noopener noreferrer');
    if (!anchor.getAttribute('target')) {
      anchor.setAttribute('target', '_blank');
    }
  });

  return wrapper.innerHTML;
}

export function sanitizeThongBaoHtml(rawHtml) {
  if (typeof rawHtml !== 'string' || !rawHtml.trim()) return '';
  const decoded = decodeEscapedHtml(rawHtml);
  const clean = DOMPurify.sanitize(decoded, {
    ALLOWED_TAGS: [
      'p',
      'br',
      'strong',
      'b',
      'em',
      'i',
      'u',
      's',
      'strike',
      'h1',
      'h2',
      'h3',
      'h4',
      'blockquote',
      'pre',
      'code',
      'ol',
      'ul',
      'li',
      'a',
      'img',
      'span',
      'div',
    ],
    ALLOWED_ATTR: ['href', 'target', 'rel', 'src', 'alt', 'title', 'width', 'height', 'data-list'],
  });
  return normalizeQuillHtml(clean);
}

export function toPlainText(rawHtml) {
  if (typeof rawHtml !== 'string' || !rawHtml.trim()) return '';
  const clean = sanitizeThongBaoHtml(rawHtml);
  if (typeof document === 'undefined') {
    return clean
      .replace(/<[^>]*>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }
  const wrapper = document.createElement('div');
  wrapper.innerHTML = clean;
  return (wrapper.textContent || wrapper.innerText || '').replace(/\s+/g, ' ').trim();
}

export function isEmptyRichText(rawHtml) {
  if (typeof rawHtml !== 'string' || !rawHtml.trim()) return true;
  const clean = sanitizeThongBaoHtml(rawHtml);
  if (!clean) return true;
  if (typeof document !== 'undefined') {
    const wrapper = document.createElement('div');
    wrapper.innerHTML = clean;
    const hasText = (wrapper.textContent || '').trim().length > 0;
    const hasImage = Boolean(wrapper.querySelector('img[src]'));
    return !hasText && !hasImage;
  }
  return toPlainText(clean).length === 0 && !/<img\b/i.test(clean);
}

export function isAllowedImageUrl(rawUrl) {
  if (typeof rawUrl !== 'string') return false;
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}
