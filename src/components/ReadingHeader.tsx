import { CHAPTER_META } from '../data/storyContent';

interface ReadingHeaderProps {
  visible: boolean;
  progress: number;
  activeChapterIndex: number;
  unlockedCount: number;
  allExpanded: boolean;
  isNightTheme: boolean;
  onToggleExpandAll: () => void;
  onJumpToChapter: (index: number) => void;
}

export function ReadingHeader({
  visible,
  progress,
  activeChapterIndex,
  unlockedCount,
  allExpanded,
  isNightTheme,
  onToggleExpandAll,
  onJumpToChapter,
}: ReadingHeaderProps) {
  const activeMeta = CHAPTER_META[activeChapterIndex] ?? CHAPTER_META[0];

  return (
    <header
      className={`reading-header ${visible ? 'is-visible' : ''} ${
        isNightTheme ? 'is-night' : ''
      }`}
      aria-label="阅读导航栏"
    >
      <div className="reading-header-inner">
        <div className="reading-brand">
          <span className="reading-book-title">写给三十岁的你</span>
          <span className="reading-divider" aria-hidden="true">
            /
          </span>
          <span className="reading-chapter-indicator">
            <span className="roman-num">{activeMeta.roman}</span>
            <span>{activeMeta.shortTitle}</span>
          </span>
        </div>

        <nav className="reading-dots" aria-label="章节进度">
          {CHAPTER_META.map((item, idx) => {
            const isUnlocked = idx < unlockedCount;
            const isActive = idx === activeChapterIndex;
            return (
              <button
                key={item.id}
                type="button"
                className={`chapter-dot ${isActive ? 'is-active' : ''} ${
                  isUnlocked ? 'is-unlocked' : 'is-locked'
                }`}
                onClick={() => onJumpToChapter(idx)}
                disabled={!isUnlocked}
                title={`${item.roman} · ${item.title}`}
                aria-label={`跳转至第 ${idx + 1} 章：${item.title}`}
              >
                <span className="dot-roman">{item.roman}</span>
              </button>
            );
          })}
        </nav>

        <div className="reading-controls">
          <button
            type="button"
            className="btn-expand-toggle"
            onClick={onToggleExpandAll}
          >
            {allExpanded ? '回归逐章阅读' : '展开全文'}
          </button>
        </div>
      </div>

      <div className="reading-progress-track" aria-hidden="true">
        <div
          className="reading-progress-fill"
          style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
        />
      </div>
    </header>
  );
}
