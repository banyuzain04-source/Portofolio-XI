import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import './CinematicLoader.css';

const NAMES = ['AHMAD', 'BANYU', 'AZKA', 'ZAIN'];

const NAME_MOTIONS = [
  {
    clipIn: 'inset(0 100% 0 0)',
    clipOut: 'inset(0 0 0 100%)',
    x: -28,
    y: 0,
    scale: 0.92,
    rotation: -1,
    charY: 16,
    exitY: -16,
  },
  {
    clipIn: 'inset(100% 0 0 0)',
    clipOut: 'inset(0 0 100% 0)',
    x: 0,
    y: 20,
    scale: 1.04,
    rotation: 0,
    charY: 18,
    exitY: -18,
  },
  {
    clipIn: 'inset(0 0 0 100%)',
    clipOut: 'inset(0 100% 0 0)',
    x: 28,
    y: 0,
    scale: 0.92,
    rotation: 1,
    charY: -14,
    exitY: 14,
  },
  {
    clipIn: 'inset(0 0 100% 0)',
    clipOut: 'inset(100% 0 0 0)',
    x: 0,
    y: -20,
    scale: 1.04,
    rotation: 0,
    charY: -18,
    exitY: 18,
  },
];

export default function CinematicLoader({ onComplete }) {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    let active = true;
    let timeline;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const finish = () => {
      if (active) onComplete();
    };

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReducedMotion) {
      finish();
      return () => {
        active = false;
        document.body.style.overflow = previousOverflow;
      };
    }

    const startTimeline = () => {
      if (!active) return;

      const names = Array.from(root.querySelectorAll('.yp-loader__name'));
      const counter = root.querySelector('.yp-loader__counter');
      const progress = root.querySelector('.yp-loader__progress');

      timeline = gsap.timeline({
        onUpdate: () => {
          const value = Math.round(timeline.progress() * 100);
          gsap.set(progress, { scaleX: timeline.progress() });
          progress.setAttribute('aria-valuenow', String(value));
        },
        onComplete: finish,
      });

      timeline.fromTo(
        root.querySelector('.yp-loader__brand'),
        { y: -10, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.35, ease: 'power2.out' },
        0,
      );
      timeline.fromTo(
        root.querySelector('.yp-loader__status'),
        { y: -8, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.35, ease: 'power2.out' },
        0.06,
      );
      timeline.fromTo(
        root.querySelector('.yp-loader__rule'),
        { scaleX: 0 },
        { scaleX: 1, duration: 0.45, ease: 'power3.inOut' },
        0.08,
      );

      let cursor = 0.32;
      names.forEach((name, index) => {
        const motion = NAME_MOTIONS[index];
        const characters = Array.from(name.querySelectorAll('.yp-loader__char'));

        timeline.call(
          () => {
            counter.textContent = `0${index + 1} / 04`;
          },
          [],
          cursor,
        );
        timeline.set(
          name,
          {
            autoAlpha: 1,
            clipPath: motion.clipIn,
            x: motion.x,
            y: motion.y,
            scale: motion.scale,
            rotation: motion.rotation,
          },
          cursor,
        );
        timeline.fromTo(
          characters,
          { yPercent: motion.charY, autoAlpha: 0 },
          {
            yPercent: 0,
            autoAlpha: 1,
            duration: 0.34,
            stagger: 0.035,
            ease: 'power3.out',
          },
          cursor,
        );
        timeline.to(
          name,
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            x: 0,
            y: 0,
            scale: 1,
            rotation: 0,
            duration: 0.38,
            ease: 'power3.out',
          },
          cursor,
        );
        timeline.to(
          characters,
          {
            yPercent: motion.exitY,
            autoAlpha: 0,
            duration: 0.22,
            stagger: 0.018,
            ease: 'power2.in',
          },
          cursor + 0.6,
        );
        timeline.to(
          name,
          {
            clipPath: motion.clipOut,
            autoAlpha: 0,
            y: motion.exitY,
            scale: 0.97,
            duration: 0.28,
            ease: 'power3.in',
          },
          cursor + 0.6,
        );

        cursor += 0.92;
      });

      timeline.to(
        root,
        {
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 0.52,
          ease: 'power3.inOut',
        },
        cursor + 0.02,
      );
    };

    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
    Promise.resolve(fontsReady)
      .then(startTimeline)
      .catch((error) => {
        console.warn('Portfolio loader could not wait for fonts; using fallback fonts.', error);
        startTimeline();
      });

    return () => {
      active = false;
      timeline?.kill();
      document.body.style.overflow = previousOverflow;
    };
  }, [onComplete]);

  return (
    <div className="yp-loader" ref={rootRef} role="status" aria-label="Portfolio loading">
      <header className="yp-loader__header">
        <div className="yp-loader__brand">
          <span className="yp-loader__mark" aria-hidden="true">XI</span>
          <span>CLASS XI - PORTOFOLIO</span>
        </div>
        <div className="yp-loader__status">
          <span>PORTFOLIO LOADING</span>
          <span className="yp-loader__counter">01 / 04</span>
        </div>
      </header>
      <div className="yp-loader__rule" aria-hidden="true" />
      <main className="yp-loader__stage" aria-hidden="true">
        {NAMES.map((name) => (
          <div className="yp-loader__name" key={name}>
            {Array.from(name).map((character, index) => (
              <span className="yp-loader__char" key={`${name}-${index}`}>
                {character}
              </span>
            ))}
          </div>
        ))}
      </main>
      <footer className="yp-loader__footer">
        <span className="yp-loader__motto">SIMPLE BUT GOOD AND UNIQUE.</span>
        <div
          className="yp-loader__progress"
          role="progressbar"
          aria-label="Portfolio loading progress"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow="0"
        />
      </footer>
    </div>
  );
}
