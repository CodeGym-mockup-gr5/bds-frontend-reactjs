import styles from './LegalTableOfContents.module.css';

export default function LegalTableOfContents({
  title,
  sections,
  activeSectionId,
  onSelectSection,
}) {
  return (
    <aside className={styles.toc} aria-label={title}>
      <h2 className={styles.heading}>{title}</h2>
      <nav aria-label={title}>
        <ol className={styles.list}>
          {sections.map((section) => {
            const isActive = section.id === activeSectionId;
            return (
              <li key={section.id}>
                <button
                  type="button"
                  className={`${styles.itemButton} ${isActive ? styles.itemButtonActive : ''}`}
                  onClick={() => onSelectSection(section.id)}
                  aria-current={isActive ? 'location' : undefined}
                >
                  {section.tieuDe}
                </button>
              </li>
            );
          })}
        </ol>
      </nav>
    </aside>
  );
}
