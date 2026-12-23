import { useEffect, useState } from 'react';
import { STAR_WISHES, YEAR_COUPLET } from '../data/storyContent';

interface ChapterFiveStarlightEpilogueProps {
  forceExpandAll: boolean;
  onResealLetter: () => void;
}

interface UserStar {
  id: number;
  x: number;
  y: number;
  bornAt: number;
  warm: boolean;
}

interface BaseStar {
  x: number;
  y: number;
  radius: number;
  phase: number;
  speed: number;
  warm: boolean;
}

const BASE_STARS: BaseStar[] = [
  { x: 0.11, y: 0.22, radius: 1.7, phase: 0.2, speed: 0.0014, warm: true },
  { x: 0.18, y: 0.43, radius: 1.2, phase: 1.5, speed: 0.0018, warm: false },
  { x: 0.24, y: 0.17, radius: 1.9, phase: 2.3, speed: 0.0012, warm: true },
  { x: 0.31, y: 0.36, radius: 1.3, phase: 0.8, speed: 0.0021, warm: false },
  { x: 0.39, y: 0.14, radius: 1.6, phase: 3.1, speed: 0.0015, warm: true },
  { x: 0.45, y: 0.29, radius: 2.1, phase: 1.1, speed: 0.0011, warm: true },
  { x: 0.52, y: 0.19, radius: 1.3, phase: 4.2, speed: 0.0019, warm: false },
  { x: 0.59, y: 0.41, radius: 1.5, phase: 2.7, speed: 0.0016, warm: true },
  { x: 0.66, y: 0.23, radius: 2.0, phase: 0.4, speed: 0.0013, warm: true },
  { x: 0.72, y: 0.34, radius: 1.2, phase: 3.8, speed: 0.0022, warm: false },
  { x: 0.78, y: 0.16, radius: 1.8, phase: 1.9, speed: 0.0014, warm: true },
  { x: 0.84, y: 0.39, radius: 1.4, phase: 5.0, speed: 0.0017, warm: false },
  { x: 0.89, y: 0.25, radius: 1.7, phase: 2.1, speed: 0.0015, warm: true },
  { x: 0.55, y: 0.53, radius: 1.1, phase: 0.9, speed: 0.002, warm: false },
];

const CURATED_STAR_SPOTS: Array<{ x: number; y: number }> = [
  { x: 0.29, y: 0.26 },
  { x: 0.51, y: 0.34 },
  { x: 0.71, y: 0.21 },
  { x: 0.41, y: 0.47 },
  { x: 0.63, y: 0.14 },
  { x: 0.17, y: 0.31 },
  { x: 0.82, y: 0.28 },
];

export function ChapterFiveStarlightEpilogue({
  forceExpandAll,
  onResealLetter,
}: ChapterFiveStarlightEpilogueProps) {
  const [canvasNode, setCanvasNode] = useState<HTMLCanvasElement | null>(null);
  const [userStars, setUserStars] = useState<UserStar[]>([]);
  const [revealedWishes, setRevealedWishes] = useState<number>(1);

  useEffect(() => {
    if (forceExpandAll) {
      setRevealedWishes(STAR_WISHES.length);
      setUserStars((prev) => {
        if (prev.length >= 4) return prev;
        const now = performance.now();
        return CURATED_STAR_SPOTS.slice(0, 4).map((spot, idx) => ({
          id: idx + 1,
          x: spot.x,
          y: spot.y,
          bornAt: now - 1600,
          warm: idx % 2 === 0,
        }));
      });
    }
  }, [forceExpandAll]);

  useEffect(() => {
    if (!canvasNode) return;
    const ctx = canvasNode.getContext('2d');
    if (!ctx) return;

    let rafId = 0;

    const resize = () => {
      const rect = canvasNode.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvasNode.width = Math.max(1, Math.floor(rect.width * dpr));
      canvasNode.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const drawSky = (now: number) => {
      const rect = canvasNode.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      if (w <= 0 || h <= 0) {
        rafId = window.requestAnimationFrame(drawSky);
        return;
      }

      // Deep quiet county-town night gradient
      const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
      skyGrad.addColorStop(0, '#0B1221');
      skyGrad.addColorStop(0.58, '#131E35');
      skyGrad.addColorStop(0.88, '#1E2C47');
      skyGrad.addColorStop(1, '#26344E');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, w, h);

      // Faint diagonal Milky Way dust glow
      ctx.save();
      ctx.translate(w * 0.52, h * 0.34);
      ctx.rotate(-0.24);
      const bandGrad = ctx.createRadialGradient(0, 0, 12, 0, 0, w * 0.56);
      bandGrad.addColorStop(0, 'rgba(218, 228, 255, 0.085)');
      bandGrad.addColorStop(0.55, 'rgba(176, 196, 238, 0.03)');
      bandGrad.addColorStop(1, 'rgba(176, 196, 238, 0)');
      ctx.fillStyle = bandGrad;
      ctx.scale(1.5, 0.42);
      ctx.beginPath();
      ctx.arc(0, 0, w * 0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Base hometown dozen+ stars
      for (const star of BASE_STARS) {
        const sx = star.x * w;
        const sy = star.y * h * 0.82;
        const twinkle = 0.55 + 0.45 * Math.sin(now * star.speed + star.phase);
        const glow = ctx.createRadialGradient(sx, sy, 0, sx, sy, star.radius * 5.2);
        const colorRGB = star.warm ? '247, 233, 200' : '216, 231, 255';
        glow.addColorStop(0, `rgba(${colorRGB}, ${0.72 * twinkle})`);
        glow.addColorStop(0.45, `rgba(${colorRGB}, ${0.18 * twinkle})`);
        glow.addColorStop(1, `rgba(${colorRGB}, 0)`);
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(sx, sy, star.radius * 5.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(${colorRGB}, ${0.7 + 0.3 * twinkle})`;
        ctx.beginPath();
        ctx.arc(sx, sy, star.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Delicate constellation lines between user-lit stars
      if (userStars.length > 1) {
        ctx.strokeStyle = 'rgba(247, 233, 200, 0.16)';
        ctx.lineWidth = 0.8;
        for (let i = 1; i < userStars.length; i++) {
          const a = userStars[i - 1];
          const b = userStars[i];
          const ax = a.x * w;
          const ay = a.y * h;
          const bx = b.x * w;
          const by = b.y * h;
          const dist = Math.hypot(ax - bx, ay - by);
          if (dist < Math.max(w, h) * 0.42) {
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(bx, by);
            ctx.stroke();
          }
        }
      }

      // User-lit stars with gentle ripple & 4-point starlight cross
      for (const star of userStars) {
        const sx = star.x * w;
        const sy = star.y * h;
        const age = Math.max(0, now - star.bornAt);
        const pulse = 0.78 + 0.22 * Math.sin(now * 0.002 + star.id);

        if (age < 1300) {
          const p = age / 1300;
          const rippleR = 6 + p * 34;
          ctx.strokeStyle = `rgba(247, 224, 178, ${(1 - p) * 0.55})`;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.arc(sx, sy, rippleR, 0, Math.PI * 2);
          ctx.stroke();
        }

        const glowR = 16 * pulse;
        const rgb = star.warm ? '248, 222, 168' : '226, 238, 255';
        const glow = ctx.createRadialGradient(sx, sy, 0, sx, sy, glowR);
        glow.addColorStop(0, `rgba(${rgb}, 0.92)`);
        glow.addColorStop(0.35, `rgba(${rgb}, 0.28)`);
        glow.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(sx, sy, glowR, 0, Math.PI * 2);
        ctx.fill();

        // Subtle 4-point sparkle cross
        const ray = 7.5 * pulse;
        ctx.strokeStyle = `rgba(${rgb}, 0.65)`;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(sx - ray, sy);
        ctx.lineTo(sx + ray, sy);
        ctx.moveTo(sx, sy - ray);
        ctx.lineTo(sx, sy + ray);
        ctx.stroke();

        ctx.fillStyle = '#FFF9EC';
        ctx.beginPath();
        ctx.arc(sx, sy, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Quiet distant county-town silhouette along the bottom horizon
      const baseLine = h * 0.87;
      ctx.fillStyle = '#0A101D';
      ctx.beginPath();
      ctx.moveTo(0, h);
      ctx.lineTo(0, baseLine + 10);
      ctx.quadraticCurveTo(w * 0.14, baseLine - 6, w * 0.28, baseLine + 6);
      ctx.lineTo(w * 0.31, baseLine - 8);
      ctx.lineTo(w * 0.36, baseLine - 14);
      ctx.lineTo(w * 0.41, baseLine - 8);
      ctx.lineTo(w * 0.41, baseLine + 6);
      ctx.quadraticCurveTo(w * 0.56, baseLine - 2, w * 0.67, baseLine + 7);
      ctx.lineTo(w * 0.69, baseLine - 10);
      ctx.lineTo(w * 0.75, baseLine - 10);
      ctx.lineTo(w * 0.77, baseLine + 5);
      ctx.quadraticCurveTo(w * 0.89, baseLine - 5, w, baseLine + 8);
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();

      // Two tiny distant warm county windows
      ctx.fillStyle = 'rgba(232, 178, 102, 0.62)';
      ctx.fillRect(w * 0.345, baseLine - 2, 3, 4);
      ctx.fillRect(w * 0.718, baseLine - 3, 3, 3);

      rafId = window.requestAnimationFrame(drawSky);
    };

    rafId = window.requestAnimationFrame(drawSky);

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(rafId);
    };
  }, [canvasNode, userStars]);

  const addStarAt = (normX: number, normY: number) => {
    const clampedX = Math.min(0.95, Math.max(0.05, normX));
    const clampedY = Math.min(0.76, Math.max(0.08, normY));
    setUserStars((prev) => [
      ...prev,
      {
        id: prev.length + 1,
        x: clampedX,
        y: clampedY,
        bornAt: performance.now(),
        warm: prev.length % 2 === 0,
      },
    ]);
    setRevealedWishes((prev) => Math.min(STAR_WISHES.length, prev + 1));
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!canvasNode) return;
    const rect = canvasNode.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    addStarAt(x, y);
  };

  const handleLightSuggestedStar = () => {
    const idx = userStars.length;
    if (idx < CURATED_STAR_SPOTS.length) {
      const spot = CURATED_STAR_SPOTS[idx];
      addStarAt(spot.x, spot.y);
      return;
    }
    const pseudoX = ((idx * 37) % 82 + 9) / 100;
    const pseudoY = ((idx * 23) % 56 + 12) / 100;
    addStarAt(pseudoX, pseudoY);
  };

  const handleRevealAllWishes = () => {
    setRevealedWishes(STAR_WISHES.length);
    if (userStars.length < 4) {
      const now = performance.now();
      const extra: UserStar[] = [];
      for (let i = userStars.length; i < 4; i++) {
        const spot = CURATED_STAR_SPOTS[i];
        extra.push({
          id: i + 1,
          x: spot.x,
          y: spot.y,
          bornAt: now - i * 160,
          warm: i % 2 === 0,
        });
      }
      setUserStars((prev) => [...prev, ...extra]);
    }
  };

  return (
    <section id="chapter-5" className="starlight-epilogue chapter-fade-in">
      <div className="dusk-transition-veil" aria-hidden="true" />

      <div className="starlight-inner">
        <div className="chapter-folio is-night-folio">
          <span className="folio-roman">EPILOGUE · 2027</span>
          <span className="folio-rule" aria-hidden="true" />
          <span className="folio-page">尾声 · 抬头看星星</span>
        </div>

        <h2 className="starlight-heading">二零二七，不急着赶路</h2>

        <p className="starlight-intro">
          写完这一年所有的起落、留白与追问，不如把屏幕亮度调低一点，回到二月老家那个没有光污染的夜晚。轻点这片夜空，每点亮一颗新的星辰，便替二零二七展开一句不急躁的轻语。
        </p>

        <div className="sky-canvas-frame">
          <canvas
            ref={setCanvasNode}
            className="sky-canvas"
            onClick={handleCanvasClick}
            aria-label="县城夜空互动画布，点击可点亮新的星星"
          />
          <div className="sky-canvas-overlay-hint" aria-hidden="true">
            轻点夜空任意一处，点亮一颗星 · 已点亮 {BASE_STARS.length + userStars.length} 颗
          </div>
        </div>

        <div className="sky-controls">
          <button
            type="button"
            className="btn-starlight-primary"
            onClick={handleLightSuggestedStar}
          >
            ✦ 点亮一颗新星
          </button>
          {revealedWishes < STAR_WISHES.length && (
            <button
              type="button"
              className="btn-starlight-quiet"
              onClick={handleRevealAllWishes}
            >
              展开全部四句 2027 轻语
            </button>
          )}
        </div>

        <div className="wishes-grid" aria-live="polite">
          {STAR_WISHES.slice(0, revealedWishes).map((wish) => (
            <div key={wish.id} className="wish-card wish-appear">
              <span className="wish-tag">{wish.tag}</span>
              <p className="wish-text">{wish.text}</p>
              <p className="wish-subtext">{wish.subtext}</p>
            </div>
          ))}
        </div>

        <figure className="year-couplet" aria-label="岁末新年寄语">
          <figcaption className="year-couplet-eyebrow">
            岁末留句 · 2026 — 2027
          </figcaption>
          <dl className="year-couplet-list">
            {YEAR_COUPLET.map((item) => (
              <div key={item.id} className="year-couplet-row">
                <dt className="year-couplet-label">{item.label}</dt>
                <dd className="year-couplet-line">{item.line}</dd>
              </div>
            ))}
          </dl>
        </figure>

        <footer className="letter-colophon">
          <div className="colophon-rule" aria-hidden="true" />
          <p className="colophon-signoff">
            愿你三十岁以后的每一年，既有穿透迷雾的判断力，也永远留得住厨房里的果香，与头顶的十几颗星。
          </p>
          <p className="colophon-date">二零二六岁末 · 写给三十岁的你</p>
          <button
            type="button"
            className="btn-reseal-letter"
            onClick={onResealLetter}
          >
            重新合上这封信，回到封面
          </button>
        </footer>
      </div>
    </section>
  );
}
