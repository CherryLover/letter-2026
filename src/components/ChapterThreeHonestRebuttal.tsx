import { useEffect, useState } from 'react';
import { BREATH_QUESTION, TOOL_VS_OUTCOME_CARDS } from '../data/storyContent';

interface ChapterThreeHonestRebuttalProps {
  forceExpandAll: boolean;
  hasNextUnlocked: boolean;
  onUnlockNext: () => void;
}

type BreathPhase = 'idle' | 'breathing' | 'done';

export function ChapterThreeHonestRebuttal({
  forceExpandAll,
  hasNextUnlocked,
  onUnlockNext,
}: ChapterThreeHonestRebuttalProps) {
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});
  const [breathPhase, setBreathPhase] = useState<BreathPhase>('idle');
  const [breathElapsedMs, setBreathElapsedMs] = useState<number>(0);

  useEffect(() => {
    if (forceExpandAll) {
      const next: Record<string, boolean> = {};
      for (const card of TOOL_VS_OUTCOME_CARDS) {
        next[card.id] = true;
      }
      setFlippedCards(next);
      setBreathPhase('done');
      setBreathElapsedMs(3000);
    }
  }, [forceExpandAll]);

  useEffect(() => {
    if (breathPhase !== 'breathing') return;
    const startAt = performance.now();
    const totalMs = 3000;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = Math.min(totalMs, now - startAt);
      setBreathElapsedMs(elapsed);
      if (elapsed >= totalMs) {
        setBreathPhase('done');
        return;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [breathPhase]);

  const toggleCard = (id: string) => {
    setFlippedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const flippedCount = TOOL_VS_OUTCOME_CARDS.filter(
    (c) => flippedCards[c.id]
  ).length;

  const flipAllCards = () => {
    const shouldFlipAll = flippedCount < TOOL_VS_OUTCOME_CARDS.length;
    const next: Record<string, boolean> = {};
    for (const card of TOOL_VS_OUTCOME_CARDS) {
      next[card.id] = shouldFlipAll;
    }
    setFlippedCards(next);
  };

  const startBreath = () => {
    setBreathElapsedMs(0);
    setBreathPhase('breathing');
  };

  const breathSecondsLeft = Math.max(
    1,
    Math.ceil((3000 - breathElapsedMs) / 1000)
  );
  const breathProgress = breathElapsedMs / 3000;
  const breathCue =
    breathElapsedMs < 1100
      ? '慢吸一口气…'
      : breathElapsedMs < 2100
      ? '停一停，先不急着辩解…'
      : '轻轻呼出来…';

  return (
    <article id="chapter-3" className="letter-chapter chapter-fade-in">
      <div className="chapter-folio">
        <span className="folio-roman">CHAPTER III</span>
        <span className="folio-rule" aria-hidden="true" />
        <span className="folio-page">第三纸 · 诚实追问</span>
      </div>

      <h2 className="chapter-heading">一句轻轻的反驳</h2>

      <div className="prose-column">
        <p className="lead-paragraph">
          写到这里，我想趁着灯还亮着，轻轻反驳你一句——不是为了挑刺，而是因为只有足够诚实，这封信才配得上你这一年的奔波。
        </p>
        <p>
          年中那次疲惫的反思里，你其实已经说中了大半真相。你写下：“不是不够努力，而是太多项目同时处于半打开的状态。”你也试着给自己立过规矩——“每个项目只留一个下一版”。可往更深处看一层，那些半打开的门背后，还藏着工程师最体面、也最隐蔽的逃避方式：
          <strong>用“造工具”的热闹，代替“直面结果”的忐忑。</strong>
        </p>
      </div>

      {/* Three Tool vs Outcome Flip Cards */}
      <section className="comparison-section" aria-label="造工具与直面结果对照卡">
        <div className="section-subhead-row">
          <div>
            <span className="panel-kicker">三组对照 · 点击翻面</span>
            <h3 className="subsection-title">精巧的准备，与停在门外的真实</h3>
          </div>
          <button
            type="button"
            className="btn-quiet-outline"
            onClick={flipAllCards}
          >
            {flippedCount === TOOL_VS_OUTCOME_CARDS.length
              ? '全部翻回正面'
              : '一次翻看三张实话'}
          </button>
        </div>

        <div className="rebuttal-grid">
          {TOOL_VS_OUTCOME_CARDS.map((card) => {
            const isFlipped = Boolean(flippedCards[card.id]);
            return (
              <button
                key={card.id}
                type="button"
                className={`rebuttal-card ${isFlipped ? 'is-flipped' : ''}`}
                onClick={() => toggleCard(card.id)}
                aria-pressed={isFlipped}
              >
                <div className="rebuttal-card-top">
                  <span className="rebuttal-index">{card.index}</span>
                  <span className="rebuttal-side-badge">
                    {isFlipped ? card.backLabel : card.frontLabel}
                  </span>
                </div>

                <div className="rebuttal-face-box">
                  <h4 className="rebuttal-card-title">
                    {isFlipped ? card.backTitle : card.frontTitle}
                  </h4>
                  <p className="rebuttal-card-body">
                    {isFlipped ? card.backBody : card.frontBody}
                  </p>
                </div>

                <div className="rebuttal-card-foot">
                  <span>{isFlipped ? '点此看回原本的准备' : '点击翻面，看另一半真相'}</span>
                  <span className="rebuttal-turn-icon" aria-hidden="true">
                    ↻
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <div className="prose-column">
        <p>
          但说句温柔的公道话，你也亲手证明过另一条路完全行得通。当你放下所有华丽的外壳，把踩过的坑与走通的方法编成一本朴素的小册子，一对一讲给真正卡在原地的人听时——它不需要炫目的动效、不需要复杂的数据看板，更不需要再造一套脚手架，就已经实实在在地帮到了对方，也有了沉甸甸的价值。
        </p>
      </div>

      {/* 3-Second Breath Pause Ritual */}
      <section className="breath-ritual-panel" aria-label="停三秒呼吸交互">
        <span className="panel-kicker">静默三秒 · 留给下一次动笔之前</span>

        <div className={`breath-stage phase-${breathPhase}`}>
          <div className="breath-ring-box" aria-hidden="true">
            <div
              className="breath-halo"
              style={{
                transform:
                  breathPhase === 'breathing'
                    ? `scale(${1 + Math.sin(breathProgress * Math.PI) * 0.42})`
                    : breathPhase === 'done'
                    ? 'scale(1.12)'
                    : 'scale(0.95)',
              }}
            />
            <div className="breath-core-circle">
              {breathPhase === 'idle' && <span className="breath-glyph">停</span>}
              {breathPhase === 'breathing' && (
                <span className="breath-countdown">{breathSecondsLeft}</span>
              )}
              {breathPhase === 'done' && <span className="breath-glyph">问</span>}
            </div>
          </div>

          {breathPhase === 'idle' && (
            <div className="breath-copy-block">
              <p className="breath-prompt">
                下一次当你又想先搭一个新框架、再写一套辅助工具时，不妨先停三秒。
              </p>
              <button
                type="button"
                className="btn-wax-secondary"
                onClick={startBreath}
              >
                停三秒，听一句实话
              </button>
            </div>
          )}

          {breathPhase === 'breathing' && (
            <div className="breath-copy-block" aria-live="polite">
              <p className="breath-cue">{breathCue}</p>
              <p className="breath-subcue">不必着急，让杂念沉淀三秒钟</p>
            </div>
          )}

          {breathPhase === 'done' && (
            <div className="breath-reveal-block" aria-live="polite">
              <blockquote className="honest-question-quote">
                「{BREATH_QUESTION}」
              </blockquote>
              <p className="breath-after-note">
                能问出这句话本身，就已经比盲目忙碌往前走了一大步。
              </p>
              <button
                type="button"
                className="btn-quiet-link"
                onClick={startBreath}
              >
                再静三秒
              </button>
            </div>
          )}
        </div>
      </section>

      {!hasNextUnlocked && (
        <div className="chapter-unfold-footer">
          <button type="button" className="btn-next-paper" onClick={onUnlockNext}>
            <span className="next-paper-hint">翻至第四纸</span>
            <span className="next-paper-title">没被喧嚣磨掉的清醒与人味</span>
          </button>
        </div>
      )}
    </article>
  );
}
