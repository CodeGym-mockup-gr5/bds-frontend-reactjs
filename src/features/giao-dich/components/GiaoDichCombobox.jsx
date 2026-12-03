import { useEffect, useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import styles from './GiaoDichCombobox.module.css';

const DEBOUNCE_MS = 300;

/**
 * Search-as-you-type picker for the create form. Typing clears the current choice; an option is
 * picked with the mouse or with the arrow keys and Enter. Options come from fetchOptions(term).
 */
export default function GiaoDichCombobox({
  id,
  value,
  onChange,
  fetchOptions,
  queryKey,
  getOptionLabel,
  renderOption = null,
  placeholder = '',
  invalid = false,
  describedBy = undefined,
  emptyText = 'Không tìm thấy kết quả',
}) {
  const [editingText, setEditingText] = useState(null);
  const [term, setTerm] = useState('');
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const timerRef = useRef(null);
  const listId = `${id}-listbox`;

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const query = useQuery({
    queryKey: [queryKey, term],
    queryFn: () => fetchOptions(term),
    enabled: open && term.length > 0,
    staleTime: 30 * 1000,
  });
  const options = Array.isArray(query.data) ? query.data : [];
  const displayText = editingText ?? (value ? getOptionLabel(value) : '');
  const showList = open && term.length > 0;

  const handleInput = (event) => {
    const text = event.target.value;
    setEditingText(text);
    setOpen(true);
    setActiveIndex(-1);
    if (value) {
      onChange(null);
    }
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setTerm(text.trim()), DEBOUNCE_MS);
  };

  const select = (option) => {
    onChange(option);
    setEditingText(null);
    setOpen(false);
    setActiveIndex(-1);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowDown' && options.length) {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((index) => (index + 1) % options.length);
    } else if (event.key === 'ArrowUp' && options.length) {
      event.preventDefault();
      setActiveIndex((index) => (index <= 0 ? options.length - 1 : index - 1));
    } else if (event.key === 'Enter' && showList) {
      event.preventDefault();
      if (activeIndex >= 0 && options[activeIndex]) {
        select(options[activeIndex]);
      }
    } else if (event.key === 'Escape' && showList) {
      event.stopPropagation();
      setOpen(false);
    }
  };

  const handleBlur = () => {
    setOpen(false);
    setEditingText(null);
  };

  const renderList = () => {
    if (query.isFetching && !options.length) {
      return <li className={styles.message}>Đang tìm...</li>;
    }
    if (query.isError) {
      return <li className={styles.message}>Không tải được dữ liệu, vui lòng thử lại.</li>;
    }
    if (!options.length) {
      return <li className={styles.message}>{emptyText}</li>;
    }
    return options.map((option, index) => (
      <li
        key={option.id}
        id={`${listId}-${option.id}`}
        role="option"
        aria-selected={index === activeIndex}
        className={index === activeIndex ? `${styles.option} ${styles.active}` : styles.option}
        // mousedown keeps focus in the input, so the blur does not close the list before the click
        onMouseDown={(event) => {
          event.preventDefault();
          select(option);
        }}
      >
        {renderOption ? renderOption(option) : getOptionLabel(option)}
      </li>
    ));
  };

  return (
    <div className={styles.wrapper}>
      <input
        id={id}
        type="text"
        role="combobox"
        autoComplete="off"
        aria-autocomplete="list"
        aria-expanded={showList}
        aria-controls={listId}
        aria-activedescendant={
          showList && options[activeIndex] ? `${listId}-${options[activeIndex].id}` : undefined
        }
        aria-invalid={invalid}
        aria-describedby={describedBy}
        className={invalid ? `${styles.input} ${styles.invalid}` : styles.input}
        placeholder={placeholder}
        value={displayText}
        onChange={handleInput}
        onFocus={() => setOpen(true)}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
      />
      <span className={styles.caret} aria-hidden="true">
        ▾
      </span>
      {showList && (
        <ul id={listId} role="listbox" className={styles.list}>
          {renderList()}
        </ul>
      )}
    </div>
  );
}
