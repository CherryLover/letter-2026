import { useEffect, useState } from 'react';
import {
  CHAPTER_ONE_NOTES,
  FLIP_COMPARISON,
  type MarginNoteItem,
} from '../data/storyContent';

interface ChapterOneBoundaryProps {
  forceExpandAll: boolean;
  hasNextUnlocked: boolean;
  onUnlockNext: () => void;
}

export function ChapterOneBoundary({
  forceExpandAll,
  hasNextUnlocked,
  onUnlockNext,
}: ChapterOneBoundaryProps) {
  const [ratioMode, setRatioMode] = useState<'past' | 'now'>('past');
  const [openNotes, setOpenNotes] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (forceExpandAll) {
      setOpenNotes({
        companies: true,
        hardware: true,
        multiMachine: true,
      });
      setRatioMode('now');
    }
  }, [forceExpandAll]);

  const toggleNote = (id: string) => {
    setOpenNotes((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const activeFlip = FLIP_COMPARISON[ratioMode];

  const renderInlineTrigger = (note: MarginNoteItem) => {
    const isOpen = Boolean(openNotes[note.id]);
    return (
      <button
        type="button"
        className={`inline-note-trigger ${isOpen ? 'is-open' : ''}`}
        onClick={() => toggleNote(note.id)}
        aria-expanded={isOpen}
      >
        <span>{note.triggerText}</span>
        <sup className="inline-note-badge">{note.label}</sup>
      </button>
    );
  };

  const renderNoteSlip = (note: MarginNoteItem) => {
    const isOpen = Boolean(openNotes[note.id]);
    return (
      <div className={`margin-slip-wrap ${isOpen ? 'is-open' : ''}`}>
        <div className="margin-slip-inner">
          <aside className="margin-slip-card" aria-label={note.heading}>
            <div className="margin-slip-head">
              <span className="margin-slip-tag">{note.label} · 夹页注记</span>
              <strong className="margin-slip-title">{note.heading}</strong>
            </div>
            <p className="margin-slip-body">{note.body}</p>
          </aside>
        </div>
      </div>
    );
  };

  return (
    <article id="chapter-1" className="letter-chapter chapter-fade-in">
      <div className="chapter-folio">
        <span className="folio-roman">CHAPTER I</span>
        <span className="folio-rule" aria-hidden="true" />
        <span className="folio-page">第一纸 · 边界</span>
      </div>

      <p className="letter-salutation">致三十岁的你：</p>

      <h2 className="chapter-heading">边界是如何悄悄碎掉的</h2>

      <div className="prose-column">
        <p className="lead-paragraph">
          转眼你已经三十岁了。写代码整整十年，
          {renderInlineTrigger(CHAPTER_ONE_NOTES.companies)}
          ，你早就过了听见一个新名词就热血沸腾的年纪。但二零二六这一年，确实发生了一件你从前没完全预料到的事——那些曾以为牢不可破的职业边界，正在无声无息地碎掉。
        </p>

        {renderNoteSlip(CHAPTER_ONE_NOTES.companies)}

        <p>
          这一年，智能工具接走了大约八成“敲键盘”的活计。那些曾经占据你大半白天的样板代码、语法翻查与机械改写，突然不再需要你一字一句硬扛。奇妙的是，当这层厚重的体力劳动被掀开，真正露出来的，反而是你十年里踩坑攒下的那两成判断力——什么值得做、哪里藏着暗礁、问题真正的切口在哪儿。
        </p>
      </div>

      <section className="interactive-panel flip-panel" aria-label="二八翻转对照条">
        <div className="panel-top-row">
          <div>
            <span className="panel-kicker">交互对照 · 二八翻转</span>
            <h3 className="panel-title">当八成敲键盘被接走，真正值钱的两成浮出了水面</h3>
          </div>

          <button
            type="button"
            className="btn-flip-action"
            onClick={() => setRatioMode((m) => (m === 'past' ? 'now' : 'past'))}
          >
            {ratioMode === 'past' ? '翻转至 2026 状态' : '回看过去十年'}
          </button>
        </div>

        <div className="flip-tabs" role="tablist" aria-label="时间阶段切换">
          <button
            type="button"
            role="tab"
            aria-selected={ratioMode === 'past'}
            className={`flip-tab ${ratioMode === 'past' ? 'is-selected' : ''}`}
            onClick={() => setRatioMode('past')}
          >
            过去十年 · 敲键盘占大头
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={ratioMode === 'now'}
            className={`flip-tab ${ratioMode === 'now' ? 'is-selected' : ''}`}
            onClick={() => setRatioMode('now')}
          >
            2026 · 判断力成为主角
          </button>
        </div>

        <div className="flip-bar-meta">
          <span className="flip-badge">{activeFlip.badge}</span>
          <span className="flip-ratio-text">{activeFlip.ratioLabel}</span>
        </div>

        <div className={`flip-bar-track mode-${ratioMode}`}>
          <div
            className="flip-segment segment-execution"
            style={{ width: `${activeFlip.leftPercent}%` }}
          >
            <span className="segment-percent">
              {ratioMode === 'past' ? '80%' : '80% 托管'}
            </span>
            <span className="segment-label">{activeFlip.leftTitle}</span>
          </div>
          <div
            className="flip-segment segment-judgment"
            style={{ width: `${activeFlip.rightPercent}%` }}
          >
            <span className="segment-percent">
              {ratioMode === 'past' ? '20%' : '核心重心'}
            </span>
            <span className="segment-label">{activeFlip.rightTitle}</span>
          </div>
        </div>

        <p className="flip-caption">{activeFlip.caption}</p>
      </section>

      <div className="prose-column">
        <p>
          一旦“不会写某门语言、没碰过某块领域”不再是挡路的高墙，你的脚步就顺着好奇心一路跨了出去。你从纯软件的世界里走了出来，开始
          {renderInlineTrigger(CHAPTER_ONE_NOTES.hardware)}
          ；也学会了不再只守着一台电脑埋头苦干，而是
          {renderInlineTrigger(CHAPTER_ONE_NOTES.multiMachine)}
          。
        </p>

        {renderNoteSlip(CHAPTER_ONE_NOTES.hardware)}
        {renderNoteSlip(CHAPTER_ONE_NOTES.multiMachine)}

        <p>
          从能力半径来看，这是你过去十年里扩张得最惊人的一年。可当我替你翻开这一整年的记录时，却在字里行间撞见了一件令人心头一紧的事。
        </p>
      </div>

      {!hasNextUnlocked && (
        <div className="chapter-unfold-footer">
          <button type="button" className="btn-next-paper" onClick={onUnlockNext}>
            <span className="next-paper-hint">翻至第二纸</span>
            <span className="next-paper-title">停在春天的生活记录</span>
          </button>
        </div>
      )}
    </article>
  );
}
