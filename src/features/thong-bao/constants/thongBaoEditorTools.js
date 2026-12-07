export const FORMAT_TOOLS = [
  {
    key: 'bold',
    label: 'Đậm',
    text: 'B',
    isActive: (editor) => editor.isActive('bold'),
    run: (chain) => chain.toggleBold(),
  },
  {
    key: 'italic',
    label: 'Nghiêng',
    text: 'I',
    isActive: (editor) => editor.isActive('italic'),
    run: (chain) => chain.toggleItalic(),
  },
  {
    key: 'underline',
    label: 'Gạch chân',
    text: 'U',
    isActive: (editor) => editor.isActive('underline'),
    run: (chain) => chain.toggleUnderline(),
  },
  {
    key: 'strike',
    label: 'Gạch ngang',
    text: 'S',
    isActive: (editor) => editor.isActive('strike'),
    run: (chain) => chain.toggleStrike(),
  },
];

export const BLOCK_TOOLS = [
  {
    key: 'h2',
    label: 'Tiêu đề lớn (H2)',
    text: 'H2',
    isActive: (editor) => editor.isActive('heading', { level: 2 }),
    run: (chain) => chain.toggleHeading({ level: 2 }),
  },
  {
    key: 'h3',
    label: 'Tiêu đề nhỏ (H3)',
    text: 'H3',
    isActive: (editor) => editor.isActive('heading', { level: 3 }),
    run: (chain) => chain.toggleHeading({ level: 3 }),
  },
  {
    key: 'bulletList',
    label: 'Danh sách chấm',
    icon: 'listBullet',
    isActive: (editor) => editor.isActive('bulletList'),
    run: (chain) => chain.toggleBulletList(),
  },
  {
    key: 'orderedList',
    label: 'Danh sách số',
    icon: 'listOrdered',
    isActive: (editor) => editor.isActive('orderedList'),
    run: (chain) => chain.toggleOrderedList(),
  },
  {
    key: 'blockquote',
    label: 'Trích dẫn',
    icon: 'quote',
    isActive: (editor) => editor.isActive('blockquote'),
    run: (chain) => chain.toggleBlockquote(),
  },
];

export const ALL_TOGGLE_TOOLS = [...FORMAT_TOOLS, ...BLOCK_TOOLS];
