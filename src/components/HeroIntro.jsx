import React, { useState, useEffect } from 'react';

export default function HeroIntro({ onExploreProjects, onExploreAbout }) {
  const eyebrowText = 'HELLO, WORLD! — PERSONAL PORTFOLIO';
  const greetingPrefix = 'Hai, aku ';
  const fullName = 'Ahmad Banyu Azka Zain.';
  const greetingText = `${greetingPrefix}${fullName}`;
  const welcomeText = 'Selamat datang di portofolioku.';
  const editionText = 'Edisi Kelas XI.';
  const supportingText = `${welcomeText} ${editionText}`;
  const descriptionText =
    'Sebuah dokumentasi perjalanan belajar, eksplorasi teknologi, eksperimen kreatif, dan berbagai proyek yang kukembangkan selama menjadi siswa kelas XI.';

  const [prefersReducedMotion] = useState(
    () => typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [displayedGreeting, setDisplayedGreeting] = useState(
    prefersReducedMotion ? greetingText : ''
  );
  const [displayedSupport, setDisplayedSupport] = useState(
    prefersReducedMotion ? supportingText : ''
  );
  const [phase, setPhase] = useState(prefersReducedMotion ? 'done' : 'greeting');
  const displayedName = displayedGreeting.slice(greetingPrefix.length);

  useEffect(() => {
    if (prefersReducedMotion) return undefined;

    const sequences = [
      { text: greetingText, update: setDisplayedGreeting },
      { text: welcomeText, update: (text) => setDisplayedSupport(text) },
      {
        text: editionText,
        update: (text) => setDisplayedSupport(`${welcomeText} ${text}`),
      },
    ];
    let sequenceIndex = 0;
    let charIndex = 0;
    let timeoutId;

    const typeNextCharacter = () => {
      const sequence = sequences[sequenceIndex];
      charIndex += 1;
      sequence.update(sequence.text.slice(0, charIndex));

      if (charIndex === sequence.text.length) {
        sequenceIndex += 1;
        charIndex = 0;

        if (sequenceIndex === sequences.length) {
          setPhase('done');
          return;
        }

        setPhase('support');
        timeoutId = setTimeout(typeNextCharacter, 450);
        return;
      }

      timeoutId = setTimeout(typeNextCharacter, 75);
    };

    timeoutId = setTimeout(typeNextCharacter, 75);
    return () => clearTimeout(timeoutId);
  }, [editionText, greetingText, prefersReducedMotion, welcomeText]);

  return (
    <section className="bg-cardBg border-2 border-ink p-6 sm:p-8 md:p-10 shadow-brutal">
      {/* Eyebrow / Label (Space Mono) */}
      <div className="mb-5">
        <span className="inline-block font-mono text-xs sm:text-sm font-bold tracking-wider uppercase bg-accent text-ink border-2 border-ink px-3 py-1 shadow-brutal-sm">
          {eyebrowText}
        </span>
      </div>

      {/* Main Heading (Syne ExtraBold 800) dengan pelindung layout shift */}
      <div className="grid mb-4">
        <h2
          aria-hidden="true"
          className="invisible col-start-1 row-start-1 font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-ink leading-[1.12] tracking-tight break-words"
        >
          <span>{greetingPrefix}</span>
          <span className="inline-block bg-accent/40 px-1.5">{fullName}</span>
        </h2>

        <h2 className="col-start-1 row-start-1 font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-ink leading-[1.12] tracking-tight break-words">
          <span>{displayedGreeting.slice(0, greetingPrefix.length)}</span>
          <span
            className={`inline-block ${displayedName ? 'bg-accent border-b-4 border-ink px-1.5 text-ink' : ''}`}
          >
            {displayedName}
          </span>
          {phase === 'greeting' && <span aria-hidden="true" className="typewriter-cursor" />}
        </h2>
      </div>

      {/* Supporting Heading (Space Grotesk 700) dengan pelindung layout shift */}
      <div className="grid mb-5">
        <p
          aria-hidden="true"
          className="invisible col-start-1 row-start-1 font-heading font-bold text-lg sm:text-xl md:text-2xl text-ink leading-snug"
        >
          {supportingText}
        </p>

        <p className="col-start-1 row-start-1 font-heading font-bold text-lg sm:text-xl md:text-2xl text-ink leading-snug">
          <span>{displayedSupport}</span>
          {phase === 'support' && <span aria-hidden="true" className="typewriter-cursor" />}
        </p>
      </div>

      {/* Description (Inter Regular 400) */}
      <p className="font-body font-normal text-base sm:text-lg text-ink/90 max-w-2xl leading-relaxed mb-7">
        {descriptionText}
      </p>

      {/* Action Buttons (Space Grotesk 700) */}
      <div className="flex flex-col sm:flex-row flex-wrap gap-3">
        <button
          onClick={onExploreProjects}
          className="w-full sm:w-auto font-heading font-bold text-sm sm:text-base bg-accent hover:bg-accentHover text-ink border-2 border-ink px-6 py-3 shadow-brutal active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all"
        >
          Eksplorasi Project →
        </button>
        <button
          onClick={onExploreAbout}
          className="w-full sm:w-auto font-heading font-bold text-sm sm:text-base bg-cardBg hover:bg-cream text-ink border-2 border-ink px-6 py-3 shadow-brutal active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all"
        >
          Tentang Perjalanan Kelas XI
        </button>
      </div>
    </section>
  );
}