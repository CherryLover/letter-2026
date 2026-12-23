import { useEffect, useState } from 'react';
import {
  FEBRUARY_MEMORIES,
  PLAYFUL_DETAILS,
  YEAR_ARCHIVE_MONTHS,
} from '../data/storyContent';

interface ChapterTwoSpringArchiveProps {
  forceExpandAll: boolean;
  hasNextUnlocked: boolean;
  onUnlockNext: () => void;
}

export function ChapterTwoSpringArchive({
  forceExpandAll,
  hasNextUnlocked,
  onUnlockNext,
}: ChapterTwoSpringArchiveProps) {
  const [selectedMonth, setSelectedMonth] = useState<number>(2);
  const [openMemories, setOpenMemories] = useState<Record<string, boolean>>({
    'apple-ribs': false,
  });
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);

  useEffect(() => {
    if (forceExpandAll) {
      const allOpen: Record<string, boolean> = {};
      for (const mem of FEBRUARY_MEMORIES) {
        allOpen[mem.id] = true;
      }
      setOpenMemories(allOpen);
      setDrawerOpen(true);
    }
  }, [forceExpandAll]);

  const activeMonthItem =
    YEAR_ARCHIVE_MONTHS.find((m) => m.month === selectedMonth) ??
    YEAR_ARCHIVE_MONTHS[1];

  const toggleMemory = (id: string) => {
    setOpenMemories((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const expandedCount = FEBRUARY_MEMORIES.filter((m) => openMemories[m.id]).length;

  const toggleAllMemories = () => {
    const shouldOpenAll = expandedCount < FEBRUARY_MEMORIES.length;
    const nextMap: Record<string, boolean> = {};
    for (const mem of FEBRUARY_MEMORIES) {
      nextMap[mem.id] = shouldOpenAll;
    }
    setOpenMemories(nextMap);
  };

  return (
    <article id="chapter-2" className="letter-chapter chapter-fade-in">
      <div className="chapter-folio">
        <span className="folio-roman">CHAPTER II</span>
        <span className="folio-rule" aria-hidden="true" />
        <span className="folio-page">第二纸 · 春天与留白</span>
      </div>

      <h2 className="chapter-heading">停在春天的生活记录</h2>

      <div className="prose-column">
        <p className="lead-paragraph">
          如果你把二零二六年的全部文字摊在桌面上，会看见一幅让人瞬间安静下来的对照图：这一年，属于你自己的、带着体温的手写生活记录，几乎全都停在了二月。
        </p>
        <p>
          三月以后，日历被另一种声音接管了——超过五百份精密、工整、由机器按日汇总的自动工作复盘，一层叠一层地铺满了春夏与秋冬。而在“生活”那一栏里，一连好几个月，纸页干净得像从未有人翻开过。直到十二月末，才在满屏工程日志的末尾，重新亮起一星只关心“个人生活”的微光。
        </p>
      </div>

      {/* 12-Month Visual Archive Strip */}
      <section className="interactive-panel archive-panel" aria-label="2026十二个月记录对照">
        <div className="panel-top-row">
          <div>
            <span className="panel-kicker">全年档案对照 · 12 MONTHS</span>
            <h3 className="panel-title">温热的二月手记，与三月之后 500+ 份冷峻的自动工作复盘</h3>
          </div>
          <div className="archive-legend" aria-hidden="true">
            <span className="legend-item">
              <i className="legend-dot warm" /> 手写生活
            </span>
            <span className="legend-item">
              <i className="legend-dot machine" /> 自动工作复盘
            </span>
            <span className="legend-item">
              <i className="legend-dot glimmer" /> 岁末微光
            </span>
          </div>
        </div>

        <div className="month-strip-grid" role="tablist" aria-label="按月查看2026记录">
          {YEAR_ARCHIVE_MONTHS.map((item) => {
            const isSelected = item.month === selectedMonth;
            const workHeight = Math.min(100, Math.round((item.workLogCount / 66) * 100));
            return (
              <button
                key={item.month}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`month-cell tone-${item.tone} ${isSelected ? 'is-selected' : ''}`}
                onClick={() => setSelectedMonth(item.month)}
              >
                <span className="month-en">{item.enShort}</span>
                <div className="month-visual-column" aria-hidden="true">
                  <span
                    className="work-bar"
                    style={{ height: `${Math.max(18, workHeight)}%` }}
                  />
                  {item.tone === 'spring' && <span className="spring-ink-halo" />}
                  {item.tone === 'glimmer' && <span className="december-spark-dot" />}
                </div>
                <span className="month-zh">{item.zhLabel}</span>
                <span className="month-life-pill">
                  {item.lifeCount > 0 ? `生活 ${item.lifeCount}` : '空白页'}
                </span>
              </button>
            );
          })}
        </div>

        <div className={`month-detail-box tone-${activeMonthItem.tone}`}>
          <div className="month-detail-meta">
            <span className="mono-stamp">{activeMonthItem.machineStamp}</span>
            <span className="month-detail-count">
              工作复盘 {activeMonthItem.workLogCount} 份 · 生活记录{' '}
              {activeMonthItem.lifeCount} 篇
            </span>
          </div>
          <p className="month-detail-summary">{activeMonthItem.summary}</p>
          <p className="month-detail-excerpt">{activeMonthItem.excerpt}</p>
        </div>
      </section>

      {/* Five February Memory Bookmarks */}
      <section className="bookmarks-section" aria-label="五张二月记忆夹页">
        <div className="section-subhead-row">
          <div>
            <span className="panel-kicker">二月记忆夹页 · 点击展开</span>
            <h3 className="subsection-title">那五件停在春天前的小事，每一件都还留着余温</h3>
          </div>
          <button
            type="button"
            className="btn-quiet-outline"
            onClick={toggleAllMemories}
          >
            {expandedCount === FEBRUARY_MEMORIES.length ? '全部折起' : '展开五张夹页'}
          </button>
        </div>

        <div className="bookmark-stack">
          {FEBRUARY_MEMORIES.map((memory) => {
            const isOpen = Boolean(openMemories[memory.id]);
            return (
              <div
                key={memory.id}
                className={`bookmark-card accent-${memory.accent} ${
                  isOpen ? 'is-open' : ''
                }`}
              >
                <button
                  type="button"
                  className="bookmark-header-btn"
                  onClick={() => toggleMemory(memory.id)}
                  aria-expanded={isOpen}
                >
                  <span className="bookmark-ribbon" aria-hidden="true" />
                  <span className="bookmark-index">{memory.indexZh}</span>
                  <div className="bookmark-heading-group">
                    <span className="bookmark-date">{memory.dateTag}</span>
                    <span className="bookmark-title">{memory.title}</span>
                    <span className="bookmark-teaser">{memory.teaser}</span>
                  </div>
                  <span className="bookmark-toggle-hint">
                    {isOpen ? '合上' : '展开'}
                  </span>
                </button>

                <div className="bookmark-body-collapse">
                  <div className="bookmark-body-inner">
                    <div className="bookmark-story-content">
                      {memory.paragraphs.map((para, pIdx) => (
                        <p key={pIdx}>{para}</p>
                      ))}
                      <p className="bookmark-postscript">—— {memory.postscript}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Playful Soul Drawer */}
      <section className="drawer-section" aria-label="但那个好玩的人一直都在">
        <div className={`playful-drawer ${drawerOpen ? 'is-open' : ''}`}>
          <button
            type="button"
            className="drawer-trigger"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-expanded={drawerOpen}
          >
            <div className="drawer-trigger-left">
              <span className="drawer-clip-tag">岁末暗格 · 附页抽屉</span>
              <h3 className="drawer-title">但那个好玩的人，其实一直都在</h3>
              <p className="drawer-subtitle">
                哪怕在忙得飞起的年末，你依然在密密麻麻的任务缝隙里，偷偷藏起了五个鲜活的瞬间。
              </p>
            </div>
            <span className="drawer-pill-btn">
              {drawerOpen ? '轻轻推回抽屉' : '拉开这格抽屉'}
            </span>
          </button>

          <div className="drawer-collapse">
            <div className="drawer-collapse-inner">
              <div className="playful-grid">
                {PLAYFUL_DETAILS.map((item) => (
                  <div key={item.id} className="playful-card">
                    <span className="playful-tag">{item.tag}</span>
                    <h4 className="playful-card-title">{item.title}</h4>
                    <p className="playful-card-desc">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {!hasNextUnlocked && (
        <div className="chapter-unfold-footer">
          <button type="button" className="btn-next-paper" onClick={onUnlockNext}>
            <span className="next-paper-hint">翻至第三纸</span>
            <span className="next-paper-title">一句轻轻的反驳</span>
          </button>
        </div>
      )}
    </article>
  );
}
