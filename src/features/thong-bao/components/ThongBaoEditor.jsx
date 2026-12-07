import { EditorContent, useEditor } from '@tiptap/react';
import { useEffect, useRef, useState } from 'react';
import FieldError from '../../../components/FieldError';
import THONG_BAO_EXTENSIONS from '../utils/thongBaoEditorExtensions';
import ThongBaoEditorToolbar from './ThongBaoEditorToolbar';
import ThongBaoLinkForm from './ThongBaoLinkForm';
import styles from './ThongBaoEditor.module.css';
import noiDungStyles from './ThongBaoNoiDung.module.css';

const IMAGE_ACCEPT = 'image/jpeg,image/png';

function useLatest(value) {
  const ref = useRef(value);
  useEffect(() => {
    ref.current = value;
  });
  return ref;
}

export default function ThongBaoEditor({
  labelId,
  errorId,
  initialValue,
  error = '',
  disabled = false,
  upload,
  onChange,
  onBlur,
}) {
  const fileInputRef = useRef(null);
  const [linkForm, setLinkForm] = useState(null);
  const callbacks = useLatest({ onChange, onBlur });
  const message = error || upload.error;

  const editor = useEditor({
    extensions: THONG_BAO_EXTENSIONS,
    content: initialValue,
    editable: !disabled,
    editorProps: {
      attributes: {
        class: `${styles.content} ${noiDungStyles.noiDung}`,
        role: 'textbox',
        'aria-multiline': 'true',
        'aria-required': 'true',
        'aria-labelledby': labelId,
        ...(message ? { 'aria-invalid': 'true', 'aria-describedby': errorId } : {}),
      },
    },
    onUpdate: ({ editor: current }) => callbacks.current.onChange(current.getHTML()),
    onBlur: ({ editor: current }) => callbacks.current.onBlur(current.getHTML()),
  });

  useEffect(() => {
    if (editor && !editor.isDestroyed) editor.setEditable(!disabled);
  }, [editor, disabled]);

  const toggleLink = () => {
    if (linkForm) {
      setLinkForm(null);
      return;
    }
    setLinkForm({ href: editor.getAttributes('link').href || '' });
  };

  const applyLink = (href) => {
    setLinkForm(null);
    const chain = editor.chain().focus().extendMarkRange('link');
    if (!href) {
      chain.unsetLink().run();
      return;
    }
    if (editor.state.selection.empty && !editor.isActive('link')) {
      chain
        .insertContent({ type: 'text', text: href, marks: [{ type: 'link', attrs: { href } }] })
        .run();
      return;
    }
    chain.setLink({ href }).run();
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (!file) return;
    upload.upload(file, (url) => {
      if (!editor || editor.isDestroyed) return;
      editor.chain().focus().setImage({ src: url, alt: file.name }).run();
    });
  };

  const wrapperClass = message ? `${styles.editor} ${styles.editorInvalid}` : styles.editor;

  return (
    <>
      <div className={wrapperClass} aria-disabled={disabled || undefined}>
        <ThongBaoEditorToolbar
          editor={editor}
          disabled={disabled}
          isUploading={upload.isUploading}
          isLinkOpen={Boolean(linkForm)}
          onToggleLink={toggleLink}
          onPickImage={() => fileInputRef.current?.click()}
        />
        {linkForm && (
          <ThongBaoLinkForm
            initialHref={linkForm.href}
            onApply={applyLink}
            onCancel={() => setLinkForm(null)}
          />
        )}
        <EditorContent editor={editor} className={styles.contentWrapper} />
        <input
          ref={fileInputRef}
          type="file"
          accept={IMAGE_ACCEPT}
          className={styles.fileInput}
          tabIndex={-1}
          aria-hidden="true"
          onChange={handleFileChange}
        />
      </div>
      <FieldError id={errorId} message={message} />
    </>
  );
}
