import Image from '@tiptap/extension-image';
import StarterKit from '@tiptap/starter-kit';
import { isAllowedImageUrl } from './thongBaoHtml';

const ThongBaoImage = Image.extend({
  parseHTML() {
    return [
      {
        tag: 'img[src]',
        getAttrs: (element) => (isAllowedImageUrl(element.getAttribute('src')) ? null : false),
      },
    ];
  },
});

const THONG_BAO_EXTENSIONS = [
  StarterKit.configure({
    code: false,
    codeBlock: false,
    horizontalRule: false,
    heading: { levels: [2, 3] },
    link: {
      openOnClick: false,
      autolink: true,
      linkOnPaste: true,
      defaultProtocol: 'https',
      protocols: ['mailto'],
    },
  }),
  ThongBaoImage.configure({ inline: false, allowBase64: false }),
];

export default THONG_BAO_EXTENSIONS;
