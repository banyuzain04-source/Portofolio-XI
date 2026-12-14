import React, { Suspense, useState } from 'react';
import { Archive, ExternalLink, Sparkles } from 'lucide-react';
import { PROJECTS } from './data/projectsData';
import HeroIntro from './components/HeroIntro';
import FloatingDock from './components/FloatingDock';
import CustomSquareCursor from './components/CustomSquareCursor';
import AboutJournalBook from './components/about/AboutJournalBook';
import DocumentArchiveSection from './components/projects/DocumentArchiveSection';
import StackSkillGallery from './components/StackSkillGallery';

const featuredProjects = PROJECTS.filter((project) => project.featured).slice(0, 3);
const semester1Projects = PROJECTS.filter((project) => project.semester === 1);
const semester2Projects = PROJECTS.filter((project) => project.semester === 2);
const CinematicLoader = React.lazy(() => import('./components/CinematicLoader'));

export default function App() {
  const [activeNav, setActiveNav] = useState('home');
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <Suspense
        fallback={
          isLoading ? (
            <div
              role="status"
              aria-label="Loading portfolio"
              style={{ position: 'fixed', inset: 0, zIndex: 10000, background: '#F8F7F2' }}
            />
          ) : null
        }
      >
        {isLoading && <CinematicLoader onComplete={() => setIsLoading(false)} />}
      </Suspense>
      <div className="min-h-screen bg-cream text-ink font-body relative">
        {/* Custom Square Cursor (Desktop fine pointer + hover only) */}
        <CustomSquareCursor />

      {/* Compact Floating Rectangular Navigation Dock */}
      <FloatingDock activeNav={activeNav} onSelectNav={setActiveNav} />

      {/* ================= AREA KONTEN UTAMA ================= */}
      {/* Padding kiri disiapkan agar dock yang melebar tidak menimpa isi utama */}
      <main className="pl-20 sm:pl-28 md:pl-32 pr-4 sm:pr-6 md:pr-10 pt-6 sm:pt-8 md:pt-10 pb-24 max-w-6xl mx-auto w-full">
        {/* Top Identity Strip Ringkas (Menggantikan Sidebar Penuh) */}
        <header className="mb-6 sm:mb-8 flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink pb-4">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-wider bg-accent text-ink border-2 border-ink px-2.5 py-0.5 inline-block mb-1.5">
              CLASS XI · PORTFOLIO
            </span>
            <p className="font-display font-extrabold text-lg sm:text-xl text-ink tracking-tight break-words">
              AHMAD BANYU AZKA ZAIN
            </p>
          </div>

          <div className="font-mono text-xs font-bold text-ink/80 bg-cardBg border-2 border-ink px-3 py-1.5 shadow-brutal-sm">
            ACTIVE VIEW: {activeNav.toUpperCase()}
          </div>
        </header>

        {/* TAMPILAN 1: HOME */}
        {activeNav === 'home' && (
          <div className="space-y-10">
            <HeroIntro
              onExploreProjects={() => setActiveNav('project')}
              onExploreAbout={() => setActiveNav('about')}
            />

            <section>
              <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h3 className="font-heading font-bold text-2xl text-ink flex items-center gap-2">
                    <Sparkles size={22} />
                    <span>Project Saat Ini</span>
                  </h3>
                  <p className="mt-2 max-w-2xl font-body text-sm text-ink/80">
                    Pilihan project yang sedang mewakili proses belajar dan perkembangan saya.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveNav('project')}
                  className="inline-flex w-fit items-center border-2 border-ink bg-accent px-4 py-2 font-heading text-sm font-bold text-ink shadow-brutal-sm transition-transform hover:-translate-y-0.5"
                >
                  Explore All Projects →
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {featuredProjects.map((project) => (
                  <article
                    key={project.id}
                    className="flex min-w-0 flex-col justify-between gap-5 border-2 border-ink bg-cardBg p-5 shadow-brutal"
                  >
                    <div className="min-w-0">
                      <div className="mb-3 flex flex-wrap items-center gap-2">
                        <span className="border-2 border-ink bg-cream px-2.5 py-1 font-mono text-xs font-bold">
                          {project.category}
                        </span>
                        <span className="border border-ink bg-neutral-100 px-2 py-1 font-mono text-[10px] font-bold text-ink/75">
                          SEMESTER {project.semester}
                        </span>
                      </div>
                      <h4 className="break-words font-heading text-lg font-bold text-ink">
                        {project.name}
                      </h4>
                      <p className="mt-2 break-words font-body text-sm leading-relaxed text-ink/80">
                        {project.desc}
                      </p>
                    </div>
                    {project.link ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-fit items-center gap-2 border-2 border-ink bg-accent px-3 py-2 font-heading text-xs font-bold text-ink shadow-brutal-sm transition-colors hover:bg-accentHover"
                      >
                        View Project
                        <ExternalLink size={14} />
                      </a>
                    ) : (
                      <span className="inline-flex w-fit border-2 border-ink bg-cream px-3 py-2 font-mono text-xs font-bold text-ink/70">
                        Link Coming Soon
                      </span>
                    )}
                  </article>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* TAMPILAN 2: PROJECT */}
        {activeNav === 'project' && (
          <div className="space-y-6">
            <div className="bg-accent border-2 border-ink p-6 sm:p-8 shadow-brutal">
              <span className="font-mono text-xs font-bold uppercase tracking-wider bg-cardBg text-ink border-2 border-ink px-2.5 py-0.5 inline-block mb-3">
                PROJECT ARCHIVE · CLASS XI
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-ink">
                Project Archive
              </h2>
              <p className="font-body text-ink/90 mt-2 max-w-2xl">
                Semua project tersusun berdasarkan semester. Pilih dokumen untuk melihat detailnya.
              </p>
            </div>

            <section aria-labelledby="semester-1-heading" className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-2 border-ink bg-cardBg p-4 shadow-brutal-sm sm:p-5">
                <div>
                  <span className="inline-block border-2 border-ink bg-accent px-2.5 py-1 font-mono text-xs font-bold">
                    SEMESTER 1
                  </span>
                  <h3
                    id="semester-1-heading"
                    className="mt-2 font-heading text-xl font-bold text-ink"
                  >
                    Completed
                  </h3>
                </div>
                <span className="border-2 border-ink bg-cream px-3 py-1 font-mono text-xs font-bold">
                  {semester1Projects.length} PROJECTS
                </span>
              </div>
              <DocumentArchiveSection projects={semester1Projects} />
            </section>

            <section aria-labelledby="semester-2-heading" className="space-y-4 pt-2">
              <div className="flex flex-wrap items-center justify-between gap-3 border-2 border-ink bg-cardBg p-4 shadow-brutal-sm sm:p-5">
                <div>
                  <h3
                    id="semester-2-heading"
                    className="font-heading text-xl font-bold text-ink"
                  >
                    SEMESTER 2
                  </h3>
                </div>
                <span className="border-2 border-ink bg-neutral-100 px-3 py-1 font-mono text-xs font-bold text-ink/75">
                  {semester2Projects.length === 0
                    ? 'COMING SOON'
                    : `${semester2Projects.length} PROJECTS`}
                </span>
              </div>
              {semester2Projects.length > 0 ? (
                <DocumentArchiveSection projects={semester2Projects} />
              ) : (
                <div className="flex flex-col items-start gap-4 border-2 border-dashed border-ink/60 bg-neutral-100 p-5 text-ink/80 shadow-brutal-sm sm:flex-row sm:items-center sm:p-6">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center border-2 border-ink bg-accent text-ink">
                    <Archive size={27} strokeWidth={2} />
                  </div>
                  <p className="max-w-2xl font-body text-sm leading-relaxed sm:text-base">
                    New projects and experiences will be documented here.
                  </p>
                </div>
              )}
            </section>
          </div>
        )}

        {/* TAMPILAN 3: ABOUT — INTERACTIVE PERSONAL JOURNAL BOOK */}
        {activeNav === 'about' && <AboutJournalBook />}

        {/* TAMPILAN 4: STACK — HORIZONTAL SKILL GALLERY */}
        {activeNav === 'stack' && <StackSkillGallery />}
      </main>
      </div>
    </>
  );
}