import { useEffect, useRef, useState } from 'react';
import useAuth from '../../../hooks/useAuth';
import { getErrorMessage } from '../../../utils/apiError';
import { formatDateTime } from '../../../utils/format';
import useTinNhan from '../hooks/useTinNhan';
import styles from './ChatThread.module.css';

const MAX_LENGTH = 1000;

function MessageList({ items, isLoading, isError, onRetry }) {
  if (isLoading) {
    return (
      <p className={styles.state} role="status">
        Đang tải tin nhắn...
      </p>
    );
  }
  if (isError) {
    return (
      <div className={styles.state} role="alert">
        <p>Không tải được tin nhắn.</p>
        <button type="button" className={styles.retryButton} onClick={onRetry}>
          Thử lại
        </button>
      </div>
    );
  }
  if (items.length === 0) {
    return <p className={styles.state}>Hãy gửi câu hỏi đầu tiên</p>;
  }

  return (
    <ol className={styles.list}>
      {items.map((tin) => (
        <li key={tin.id} className={tin.cuaToi ? styles.mine : styles.theirs}>
          <span className={styles.sender}>
            {`${tin.cuaToi ? 'Bạn' : tin.tenNguoiGui || ''} · ${formatDateTime(tin.guiLuc)}`}
          </span>
          <p className={styles.bubble}>{tin.noiDung}</p>
        </li>
      ))}
    </ol>
  );
}

export default function ChatThread({ hoiThoaiId, goiY = [] }) {
  const { showToast } = useAuth();
  const { items, isLoading, isError, refetch, send, isSending } = useTinNhan(hoiThoaiId);
  const [text, setText] = useState('');
  const messagesRef = useRef(null);
  const lastId = items[items.length - 1]?.id;

  useEffect(() => {
    const element = messagesRef.current;
    if (element) {
      element.scrollTop = element.scrollHeight;
    }
  }, [lastId, isLoading]);
  const canSend = text.trim().length > 0 && !isSending;

  const guiNoiDung = async (noiDung, onSuccess) => {
    try {
      await send(noiDung);
      onSuccess?.();
    } catch (error) {
      showToast(getErrorMessage(error, 'Không gửi được tin nhắn. Vui lòng thử lại.'), 'error');
    }
  };

  const submit = () => {
    if (canSend) {
      guiNoiDung(text.trim(), () => setText(''));
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      submit();
    }
  };

  return (
    <div className={styles.thread}>
      <div ref={messagesRef} className={styles.messages} aria-live="polite">
        <MessageList items={items} isLoading={isLoading} isError={isError} onRetry={refetch} />
      </div>
      <form
        className={styles.composer}
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
      >
        {goiY.length > 0 && (
          <div className={styles.suggestions} role="group" aria-label="Câu hỏi gợi ý">
            {goiY.map((cauHoi) => (
              <button
                key={cauHoi}
                type="button"
                className={styles.suggestion}
                onClick={() => guiNoiDung(cauHoi)}
                disabled={isSending}
              >
                {cauHoi}
              </button>
            ))}
          </div>
        )}
        <textarea
          aria-label="Nội dung tin nhắn"
          className={styles.input}
          rows={2}
          maxLength={MAX_LENGTH}
          value={text}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Nhập tin nhắn..."
        />
        <div className={styles.composerFooter}>
          <span className={styles.counter}>{`${text.length}/${MAX_LENGTH}`}</span>
          <button type="submit" className={styles.sendButton} disabled={!canSend}>
            {isSending ? 'Đang gửi...' : 'Gửi'}
          </button>
        </div>
      </form>
    </div>
  );
}
