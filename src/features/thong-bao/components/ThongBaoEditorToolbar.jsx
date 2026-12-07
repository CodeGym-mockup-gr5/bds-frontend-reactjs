import { useEditorState } from '@tiptap/react';
import Icon from '../../../components/Icon';
import { ALL_TOGGLE_TOOLS, BLOCK_TOOLS, FORMAT_TOOLS } from '../constants/thongBaoEditorTools';
import styles from './ThongBaoEditor.module.css';

const EMPTY_STATE = { active: {}, isLink: false, canUndo: false, canRedo: false };

function selectToolbarState({ editor }) {
  if (!editor) return EMPTY_STATE;
  return {
    active: Object.fromEntries(ALL_TOGGLE_TOOLS.map((tool) => [tool.key, tool.isActive(editor)])),
    isLink: editor.isActive('link'),
    canUndo: editor.can().undo(),
    canRedo: editor.can().redo(),
  };
}

function ToolButton({ label, active = undefined, disabled, onClick, children }) {
  const className = active ? `${styles.toolButton} ${styles.toolButtonActive}` : styles.toolButton;
  return (
    <button
      type="button"
      className={className}
      aria-label={label}
      title={label}
      aria-pressed={active}
      disabled={disabled}
      onMouseDown={(event) => event.preventDefault()}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

function ToggleGroup({ tools, editor, state, disabled }) {
  return (
    <div className={styles.toolGroup}>
      {tools.map((tool) => (
        <ToolButton
          key={tool.key}
          label={tool.label}
          active={Boolean(state.active[tool.key])}
          disabled={disabled}
          onClick={() => tool.run(editor.chain().focus()).run()}
        >
          {tool.icon ? (
            <Icon name={tool.icon} size={18} />
          ) : (
            <span className={`${styles.toolText} ${styles[`toolText_${tool.key}`] || ''}`}>
              {tool.text}
            </span>
          )}
        </ToolButton>
      ))}
    </div>
  );
}

export default function ThongBaoEditorToolbar({
  editor,
  disabled,
  isUploading,
  isLinkOpen,
  onToggleLink,
  onPickImage,
}) {
  const state = useEditorState({ editor, selector: selectToolbarState }) ?? EMPTY_STATE;
  const isDisabled = disabled || !editor;

  return (
    <div className={styles.toolbar} role="toolbar" aria-label="Định dạng nội dung thông báo">
      <ToggleGroup tools={FORMAT_TOOLS} editor={editor} state={state} disabled={isDisabled} />
      <ToggleGroup tools={BLOCK_TOOLS} editor={editor} state={state} disabled={isDisabled} />
      <div className={styles.toolGroup}>
        <ToolButton
          label="Chèn link"
          active={state.isLink || isLinkOpen}
          disabled={isDisabled}
          onClick={onToggleLink}
        >
          <Icon name="link" size={18} />
        </ToolButton>
        <ToolButton
          label="Bỏ link"
          disabled={isDisabled || !state.isLink}
          onClick={() => editor.chain().focus().extendMarkRange('link').unsetLink().run()}
        >
          <Icon name="unlink" size={18} />
        </ToolButton>
        <ToolButton
          label={isUploading ? 'Đang tải ảnh lên' : 'Chèn ảnh'}
          disabled={isDisabled || isUploading}
          onClick={onPickImage}
        >
          {isUploading ? (
            <span className={styles.spinner} aria-hidden="true" />
          ) : (
            <Icon name="image" size={18} />
          )}
        </ToolButton>
      </div>
      <div className={styles.toolGroup}>
        <ToolButton
          label="Hoàn tác"
          disabled={isDisabled || !state.canUndo}
          onClick={() => editor.chain().focus().undo().run()}
        >
          <Icon name="undo" size={18} />
        </ToolButton>
        <ToolButton
          label="Làm lại"
          disabled={isDisabled || !state.canRedo}
          onClick={() => editor.chain().focus().redo().run()}
        >
          <Icon name="redo" size={18} />
        </ToolButton>
      </div>
      {isUploading && (
        <span className={styles.uploadStatus} role="status">
          Đang tải ảnh lên...
        </span>
      )}
    </div>
  );
}
