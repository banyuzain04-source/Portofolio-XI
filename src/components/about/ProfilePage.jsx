import React, { useState } from 'react';
import { Camera, UserCheck } from 'lucide-react';
import { JOURNAL_PROFILE } from '../../data/journalData';

export default function ProfilePage() {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="journal-page-enter space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-ink pb-3">
        <div>
          <span className="font-mono text-xs font-bold uppercase tracking-wider bg-accent text-ink border-2 border-ink px-2.5 py-0.5 inline-block mb-1.5">
            PAGE 01 · PROFILE
          </span>
          <h3 className="font-heading font-bold text-2xl sm:text-3xl text-ink">
            Profile — Ahmad Banyu Azka Zain
          </h3>
        </div>
        <span className="font-mono text-xs font-bold bg-cream text-ink border-2 border-ink px-3 py-1">
          CLASS XI · HSI BOARDING SCHOOL
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
        {/* Kotak Foto */}
        <div className="md:col-span-5 bg-cream border-2 border-ink p-3 shadow-brutal-sm">
          <div className="aspect-[4/4] w-full bg-cardBg border-2 border-ink overflow-hidden flex items-center justify-center">
            {!imgError && JOURNAL_PROFILE.photoSrc ? (
              <img
                src={JOURNAL_PROFILE.photoSrc}
                alt={JOURNAL_PROFILE.photoAlt}
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="p-4 text-center space-y-2">
                <Camera size={28} className="mx-auto text-ink" />
                <p className="font-mono text-xs font-bold text-ink">FOTO BELUM DIPASANG</p>
                <p className="font-body text-xs text-ink/75 break-all">
                  Taruh file di {JOURNAL_PROFILE.photoSrc}
                </p>
              </div>
            )}
          </div>
          <p className="font-mono text-[11px] font-bold text-ink/80 mt-2.5 text-center">
            {JOURNAL_PROFILE.photoAlt.toUpperCase()}
          </p>
        </div>

        {/* Ringkasan Profil */}
        <div className="md:col-span-7 bg-cream border-2 border-ink p-5 shadow-brutal-sm space-y-3">
          <div className="flex items-center gap-2 font-heading font-bold text-lg text-ink">
            <UserCheck size={20} />
            <span>Catatan Profil</span>
          </div>
          <p className="font-body text-sm sm:text-base text-ink/90 leading-relaxed">
            {JOURNAL_PROFILE.summary}
          </p>
          <div className="pt-2 border-t border-ink/30 font-mono text-xs text-ink/80 space-y-1">
            <p>• FOKUS CODING: JAVASCRIPT &amp; REACT</p>
            <p>• HAFALAN: AL-QUR&apos;AN JUZ 28</p>
            <p>• LINGKUNGAN: HSI BOARDING SCHOOL</p>
          </div>
        </div>
      </div>
    </div>
  );
}