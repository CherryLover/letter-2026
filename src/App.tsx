import { useEffect, useState } from 'react';
import { CHAPTER_META } from './data/storyContent';
import { EnvelopePrelude } from './components/EnvelopePrelude';
import { ReadingHeader } from './components/ReadingHeader';
import { ChapterOneBoundary } from './components/ChapterOneBoundary';
import { ChapterTwoSpringArchive } from './components/ChapterTwoSpringArchive';
import { ChapterThreeHonestRebuttal } from './components/ChapterThreeHonestRebuttal';
import { ChapterFourClarityAndWarmth } from './components/ChapterFourClarityAndWarmth';
import { ChapterFiveStarlightEpilogue } from './components/ChapterFiveStarlightEpilogue';

export function App() {
  const [letterOpened, setLetterOpened] = useState(false);
  const [unlockedChapters, setUnlockedChapters] = useState(1);
  const [allExpanded, setAllExpanded] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeChapterIndex, setActiveChapterIndex] = useState(0);
  const [isNightTheme, setIsNightTheme] = useState(false);

  const handleOpenLetter = (expandAll = false) => {
    setLetterOpened(true);
    if (expandAll) {
      setUnlockedChapters(CHAPTER_META.length);
      setAllExpanded(true);
    } else {
      setUnlockedChapters(1);
      setAllExpanded(false);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUnlockChapter = (nextCount: number) => {
    setUnlockedChapters((prev) => Math.max(prev, nextCount));
    const targetMeta = CHAPTER_META[nextCount - 1];
    if (targetMeta) {
      window.setTimeout(() => {
        const el = document.getElementById(targetMeta.id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 90);
    }
  };

  const handleToggleExpandAll = () => {
    if (allExpanded) {
      setAllExpanded(false);
    } else {
      setUnlockedChapters(CHAPTER_META.length);
      setAllExpanded(true);
    }
  };

  const handleJumpToChapter = (idx: number) => {
    const meta = CHAPTER_META[idx];
    if (!meta) return;
    const el = document.getElementById(meta.id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleResealLetter = () => {
    setLetterOpened(false);
    setUnlockedChapters(1);
    setAllExpanded(false);
    setIsNightTheme(false);
    setActiveChapterIndex(0);
    setScrollProgress(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    if (!letterOpened) return;

    const updateScrollState = () => {
      const docEl = document.documentElement;
      const maxScroll = Math.max(1, docEl.scrollHeight - window.innerHeight);
      const pct = (window.scrollY / maxScroll) * 100;
      setScrollProgress(pct);

      const viewportMid = window.innerHeight * 0.38;
      let latestIdx = 0;

      for (let i = 0; i < unlockedChapters; i++) {
        const meta = CHAPTER_META[i];
        const el = document.getElementById(meta.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportMid) {
          latestIdx = i;
        }
      }
      setActiveChapterIndex(latestIdx);

      const epilogueEl = document.getElementById('chapter-5');
      if (epilogueEl) {
        const epRect = epilogueEl.getBoundingClientRect();
        setIsNightTheme(epRect.top <= window.innerHeight * 0.24);
      } else {
        setIsNightTheme(false);
      }
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);

    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [letterOpened, unlockedChapters]);

  return (
    <div className="site-shell">
      <div className="paper-grain-overlay" aria-hidden="true" />

      {!letterOpened ? (
        <EnvelopePrelude onOpenLetter={handleOpenLetter} />
      ) : (
        <>
          <ReadingHeader
            visible={letterOpened}
            progress={scrollProgress}
            activeChapterIndex={activeChapterIndex}
            unlockedCount={unlockedChapters}
            allExpanded={allExpanded}
            isNightTheme={isNightTheme}
            onToggleExpandAll={handleToggleExpandAll}
            onJumpToChapter={handleJumpToChapter}
          />

          <main className="letter-main">
            <div className="letter-sheet-container">
              <ChapterOneBoundary
                forceExpandAll={allExpanded}
                hasNextUnlocked={unlockedChapters >= 2}
                onUnlockNext={() => handleUnlockChapter(2)}
              />

              {unlockedChapters >= 2 && (
                <ChapterTwoSpringArchive
                  forceExpandAll={allExpanded}
                  hasNextUnlocked={unlockedChapters >= 3}
                  onUnlockNext={() => handleUnlockChapter(3)}
                />
              )}

              {unlockedChapters >= 3 && (
                <ChapterThreeHonestRebuttal
                  forceExpandAll={allExpanded}
                  hasNextUnlocked={unlockedChapters >= 4}
                  onUnlockNext={() => handleUnlockChapter(4)}
                />
              )}

              {unlockedChapters >= 4 && (
                <ChapterFourClarityAndWarmth
                  hasNextUnlocked={unlockedChapters >= 5}
                  onUnlockNext={() => handleUnlockChapter(5)}
                />
              )}
            </div>

            {unlockedChapters >= 5 && (
              <ChapterFiveStarlightEpilogue
                forceExpandAll={allExpanded}
                onResealLetter={handleResealLetter}
              />
            )}
          </main>
        </>
      )}
    </div>
  );
}

export default App;
