import React, { useState } from 'react';
import { FileText, Plus, ExternalLink, FolderOpen } from 'lucide-react';

function formatDocNumber(index) {
  return String(index + 1).padStart(2, '0');
}

function getProjectUrl(project) {
  const rawUrl = project?.url || project?.link || project?.demoUrl || project?.repoUrl || '';
  return typeof rawUrl === 'string' ? rawUrl.trim() : '';
}

export default function DocumentArchiveSection({ projects = [] }) {
  // Hanya satu dokumen yang dapat terbuka pada satu waktu
  const [expandedId, setExpandedId] = useState(null);

  const handleToggleRow = (docKey) => {
    setExpandedId((prev) => (prev === docKey ? null : docKey));
  };

  return (
    <section aria-label="Project Document Archive" className="space-y-4">
      {projects.map((project, index) => {
        const docKey = project.id ?? `${project.title || 'project'}-${index}`;
        const isExpanded = expandedId === docKey;
        const docNumber = formatDocNumber(index);
        const projectUrl = getProjectUrl(project);
        const hasValidUrl = Boolean(projectUrl);

        return (
          <article
            key={docKey}
            className={`border-2 border-ink transition-all ${
              isExpanded ? 'bg-cardBg shadow-brutal-lg' : 'bg-cream hover:bg-cardBg shadow-brutal'
            }`}
          >
            {/* Baris Utama Dokumen (Collapsed / Header) */}
            <button
              type="button"
              onClick={() => handleToggleRow(docKey)}
              aria-expanded={isExpanded}
              className={`w-full px-4 sm:px-6 py-4 flex items-center justify-between gap-3 sm:gap-4 text-left transition-colors ${
                isExpanded ? 'bg-accent/35 border-b-2 border-ink' : 'bg-transparent'
              }`}
            >
              <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                {/* Nomor Dokumen (01, 02, ...) */}
                <span
                  className={`font-mono text-xs sm:text-sm font-bold border-2 border-ink px-2.5 py-1 shrink-0 ${
                    isExpanded ? 'bg-accent text-ink' : 'bg-cardBg text-ink'
                  }`}
                >
                  {docNumber}
                </span>

                {/* Ikon Dokumen Kecil */}
                <span className="w-8 h-8 bg-cardBg border-2 border-ink flex items-center justify-center shrink-0 text-ink">
                  {isExpanded ? <FolderOpen size={16} /> : <FileText size={16} />}
                </span>

                {/* Judul Proyek */}
                <h3 className="font-heading font-bold text-base sm:text-lg text-ink truncate">
                  {project.title || project.name}
                </h3>
              </div>

              <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
                {/* Label Kategori (English atau IT) */}
                {project.category && (
                  <span
                    className={`font-mono text-xs font-bold border-2 border-ink px-2.5 py-1 ${
                      project.category === 'IT'
                        ? 'bg-accent text-ink'
                        : 'bg-cardBg text-ink'
                    }`}
                  >
                    {project.category}
                  </span>
                )}

                {/* Indikator Expand (+) */}
                <span
                  aria-hidden="true"
                  className={`w-8 h-8 border-2 border-ink flex items-center justify-center font-mono font-bold transition-transform duration-200 ${
                    isExpanded ? 'bg-accent text-ink rotate-45' : 'bg-cardBg text-ink rotate-0'
                  }`}
                >
                  <Plus size={16} strokeWidth={2.5} />
                </span>
              </div>
            </button>

            {/* Panel Detail Accordion (Expanded State) */}
            <div
              className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${
                isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <div className="p-4 sm:p-6 bg-cardBg space-y-4">
                  {/* Deskripsi Proyek */}
                  {(project.description || project.desc) && (
                    <p className="font-body text-sm sm:text-base text-ink/90 leading-relaxed">
                      {project.description || project.desc}
                    </p>
                  )}

                  {/* Metadata Jika Tersedia pada Data Asli */}
                  <div className="flex flex-wrap gap-2">
                    {project.category && (
                      <span className="font-mono text-xs font-bold bg-cream text-ink border border-ink px-2.5 py-1">
                        CATEGORY: {project.category}
                      </span>
                    )}
                    {project.tech && (
                      <span className="font-mono text-xs font-bold bg-cream text-ink border border-ink px-2.5 py-1">
                        TECH: {Array.isArray(project.tech) ? project.tech.join(', ') : project.tech}
                      </span>
                    )}
                    {project.date && (
                      <span className="font-mono text-xs font-bold bg-cream text-ink border border-ink px-2.5 py-1">
                        DATE: {project.date}
                      </span>
                    )}
                    {project.status && (
                      <span className="font-mono text-xs font-bold bg-cream text-ink border border-ink px-2.5 py-1">
                        STATUS: {project.status}
                      </span>
                    )}
                  </div>

                  {/* Tombol Link atau Status Jika Belum Ada URL */}
                  <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-ink/20">
                    {hasValidUrl ? (
                      <a
                        href={projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 font-heading font-bold text-xs sm:text-sm bg-accent hover:bg-accentHover text-ink border-2 border-ink px-4 py-2.5 shadow-brutal-sm active:translate-x-0.5 active:translate-y-0.5 transition-all"
                      >
                        <span>VIEW PROJECT →</span>
                        <ExternalLink size={15} />
                      </a>
                    ) : (
                      <span className="font-mono text-xs font-bold bg-cream text-ink/75 border-2 border-ink px-3 py-2">
                        LINK UNAVAILABLE / PENDING
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}