import React, { useState } from 'react';
import { BookOpen, CornerUpLeft, Bookmark } from 'lucide-react';
import ProfilePage from './ProfilePage';
import AchievementPage from './AchievementPage';
import SocialPage from './SocialPage';

const JOURNAL_TABS = [
  {
    id: 'profile',
    code: '01',
    label: '01 — Profile',
    tabBg: 'bg-accent', // Yellow #FFD943
  },
  {
    id: 'achievement',
    code: '02',
    label: '02 — Achievement',
    tabBg: 'bg-emerald-200', // Mint
  },
  {
    id: 'social',
    code: '03',
    label: '03 — Social',
    tabBg: 'bg-sky-200', // Light blue
  },
];

export default function AboutJournalBook() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');

  // Tampilan Sampul Buku (Book Cover) sebelum dibuka
  if (!isOpen) {
    return (
      <div className="journal-page-enter max-w-2xl mx-auto">
        <div className="bg-cream border-2 border-ink p-3 sm:p-4 shadow-brutal-lg">
          {/* Jilid / Spine Accent di sisi kiri sampul */}
          <div className="border-2 border-ink bg-cardBg p-6 sm:p-8 md:p-10 relative overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
              <span className="font-mono text-xs font-bold uppercase tracking-wider bg-accent text-ink border-2 border-ink px-3 py-1 shadow-brutal-sm">
                Class XI · HSI Boarding School
              </span>
              <span className="font-mono text-xs font-bold text-ink/75 flex items-center gap-1.5">
                <Bookmark size={14} />
                <span>PERSONAL EDITION</span>
              </span>
            </div>

            <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-ink leading-[1.08] tracking-tight mb-3 break-words">
              AZKA&apos;S PERSONAL JOURNAL
            </h2>

            <p className="font-heading font-bold text-lg sm:text-xl text-ink mb-2">
              A Journey of Learning.
            </p>

            <p className="font-mono text-xs sm:text-sm font-bold text-ink/85 mb-6">
              Owner: Ahmad Banyu Azka Zain
            </p>

            <div className="bg-cream border-2 border-ink p-4 mb-8">
              <p className="font-body text-sm sm:text-base text-ink/90 leading-relaxed">
                Buku catatan ini mendokumentasikan perjalanan belajarku, berbagai proyek yang
                dikerjakan, serta proses pengembangan diri selama menempuh pendidikan.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 font-heading font-bold text-sm sm:text-base bg-accent hover:bg-accentHover text-ink border-2 border-ink px-6 py-3.5 shadow-brutal active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all"
            >
              <BookOpen size={19} />
              <span>OPEN MY BOOK</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Tampilan Buku Terbuka (Open Book) + Sticky Note Navigation
  return (
    <div className="journal-page-enter w-full">
      {/* Baris atas kecil untuk menutup kembali ke sampul buku */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          className="inline-flex items-center gap-2 font-heading font-bold text-xs sm:text-sm bg-cardBg hover:bg-cream text-ink border-2 border-ink px-3.5 py-2 shadow-brutal-sm active:translate-x-0.5 active:translate-y-0.5 transition-all"
        >
          <CornerUpLeft size={15} />
          <span>Tutup ke Cover</span>
        </button>

        <span className="font-mono text-xs font-bold bg-cream text-ink border-2 border-ink px-3 py-1">
          AZKA&apos;S PERSONAL JOURNAL · OPEN
        </span>
      </div>

      {/* Container Buku Terbuka: di desktop tab menjorok di kanan, di mobile horizontal di atas */}
      <div className="flex flex-col lg:flex-row lg:items-start gap-0">
        {/* Sticky Note Tabs — Mobile: Horizontal di atas konten buku */}
        <div
          role="tablist"
          aria-label="Journal Book Sections"
          className="flex lg:hidden flex-wrap gap-2 mb-3"
        >
          {JOURNAL_TABS.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={`font-mono text-xs font-bold text-ink ${tab.tabBg} border-2 border-ink px-3.5 py-2 transition-all ${
                  isSelected
                    ? 'shadow-brutal -translate-y-0.5 ring-2 ring-ink'
                    : 'shadow-brutal-sm opacity-85 hover:opacity-100'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Halaman Utama Buku Terbuka */}
        <div className="flex-1 min-w-0 bg-cardBg border-2 border-ink shadow-brutal-lg p-5 sm:p-7 md:p-8">
          {/* Garis lipatan tengah buku (subtle spine crease) */}
          <div className="border-2 border-ink bg-cardBg p-4 sm:p-6">
            {activeTab === 'profile' && <ProfilePage />}
            {activeTab === 'achievement' && <AchievementPage />}
            {activeTab === 'social' && <SocialPage />}
          </div>
        </div>

        {/* Sticky Note Tabs — Desktop: Bookmark menjorok ke sisi kanan buku */}
        <div
          role="tablist"
          aria-label="Journal Book Sections"
          className="hidden lg:flex flex-col gap-3 pt-6 pl-0 shrink-0"
        >
          {JOURNAL_TABS.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={`font-mono text-xs font-bold text-ink ${tab.tabBg} border-2 border-l-0 border-ink px-4 py-3 text-left transition-all ${
                  isSelected
                    ? 'translate-x-2 shadow-brutal pr-5'
                    : 'translate-x-0 shadow-brutal-sm opacity-80 hover:opacity-100 hover:translate-x-1'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}