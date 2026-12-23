import { useState } from 'react';

interface EnvelopePreludeProps {
  onOpenLetter: (expandAll?: boolean) => void;
}

export function EnvelopePrelude({ onOpenLetter }: EnvelopePreludeProps) {
  const [openingState, setOpeningState] = useState<'sealed' | 'unsealing'>('sealed');

  const handleOpen = (expandAll = false) => {
    if (openingState === 'unsealing') return;
    setOpeningState('unsealing');
    window.setTimeout(() => {
      onOpenLetter(expandAll);
    }, 680);
  };

  return (
    <section
      className={`prelude-screen ${openingState === 'unsealing' ? 'is-unsealing' : ''}`}
      aria-label="信封序幕"
    >
      <div className="prelude-inner">
        <p className="prelude-kicker">ANNUAL LETTER · ARCHIVAL EDITION</p>

        <div
          className={`envelope-stage ${openingState === 'unsealing' ? 'is-open' : ''}`}
          role="button"
          tabIndex={0}
          aria-label="拆开《写给三十岁的你》这封信"
          onClick={() => handleOpen(false)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleOpen(false);
            }
          }}
        >
          <div className="envelope-back" />

          <div className="envelope-letter-peek" aria-hidden="true">
            <span className="peek-folio">二零二六 · 岁末</span>
            <span className="peek-line" />
            <span className="peek-line short" />
          </div>

          <div className="envelope-flap" aria-hidden="true" />

          <div className="envelope-postmark-overlay" aria-hidden="true">
            <span className="postmark-ring">
              <span>2026</span>
              <span className="postmark-sep" />
              <span>岁末</span>
            </span>
            <span className="postmark-waves" />
          </div>

          <div className="envelope-front">
            <div className="envelope-address">
              <span className="envelope-to">致 · 三十岁的你</span>
              <h1 className="envelope-title">写给三十岁的你</h1>
              <p className="envelope-subtitle">
                关于悄然碎掉的边界、停在二月的春天，与老家夜空的十几颗星
              </p>
            </div>

            <div className="envelope-seal" aria-hidden="true">
              <svg viewBox="0 0 64 64" className="seal-svg">
                <circle cx="32" cy="32" r="28" fill="none" stroke="rgba(245,241,232,0.42)" strokeWidth="1.2" />
                <path
                  d="M32 15 L35.2 28.8 L49 32 L35.2 35.2 L32 49 L28.8 35.2 L15 32 L28.8 28.8 Z"
                  fill="#F5F1E8"
                />
              </svg>
            </div>
          </div>
        </div>

        <div className="prelude-actions">
          <button
            type="button"
            className="btn-wax-primary"
            onClick={() => handleOpen(false)}
            disabled={openingState === 'unsealing'}
          >
            <span>{openingState === 'unsealing' ? '正在展信…' : '拆开这封信'}</span>
            <svg viewBox="0 0 20 20" className="btn-arrow" aria-hidden="true">
              <path
                d="M4 10h11m-4-4 4 4-4 4"
                fill="none"
                stroke="#FAF6EE"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <button
            type="button"
            className="btn-quiet-link"
            onClick={() => handleOpen(true)}
            disabled={openingState === 'unsealing'}
          >
            或直接展开全信（一次阅览全部章节与夹页）
          </button>
        </div>

        <p className="prelude-footnote">
          共五纸 · 建议慢读，亦可随时点击每一页里的夹页注记与书签
        </p>
      </div>
    </section>
  );
}
