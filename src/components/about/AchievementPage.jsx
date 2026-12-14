import React from 'react';
import { Award, ExternalLink, FileText } from 'lucide-react';
import { JOURNAL_CERTIFICATES } from '../../data/journalData';

export default function AchievementPage() {
  return (
    <div className="journal-page-enter space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-ink pb-3">
        <div>
          <span className="font-mono text-xs font-bold uppercase tracking-wider bg-emerald-200 text-ink border-2 border-ink px-2.5 py-0.5 inline-block mb-1.5">
            PAGE 02 · ACHIEVEMENT &amp; CERTIFICATES
          </span>
          <h3 className="font-heading font-bold text-2xl sm:text-3xl text-ink">
            Achievement &amp; Sertifikat
          </h3>
        </div>
        <span className="font-mono text-xs font-bold bg-cream text-ink border-2 border-ink px-3 py-1 flex items-center gap-1.5">
          <Award size={14} />
          <span>{JOURNAL_CERTIFICATES.length} SERTIFIKAT</span>
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5">
        {JOURNAL_CERTIFICATES.map((cert) => {
          const encodedPdfUrl = encodeURI(cert.pdfSrc);

          return (
            <article
              key={cert.id}
              className="bg-cream border-2 border-ink p-4 sm:p-5 shadow-brutal-sm space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b-2 border-ink pb-3">
                <div className="space-y-1">
                  <span className="font-mono text-[11px] font-bold bg-emerald-200 text-ink border border-ink px-2 py-0.5 inline-block">
                    {cert.issuer}
                  </span>
                  <h4 className="font-heading font-bold text-xl text-ink">{cert.title}</h4>
                  <p className="font-body text-sm text-ink/85 leading-relaxed">{cert.note}</p>
                </div>

                <a
                  href={encodedPdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 font-heading font-bold text-xs bg-accent hover:bg-accentHover text-ink border-2 border-ink px-3.5 py-2 shadow-brutal-sm shrink-0"
                >
                  <span>Buka PDF</span>
                  <ExternalLink size={14} />
                </a>
              </div>

              {/* Pratinjau PDF di dalam halaman buku */}
              <div className="bg-cardBg border-2 border-ink overflow-hidden">
                <div className="bg-white border-b-2 border-ink px-3 py-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] font-bold text-ink">
                  <span className="inline-flex items-center gap-1.5">
                    <FileText size={14} />
                    <span>ID: {cert.credentialId}</span>
                  </span>
                  <span>TERBIT: {cert.issuedOn}</span>
                </div>

                <iframe
                  src={encodedPdfUrl}
                  title={cert.title}
                  className="w-full h-72 sm:h-80 bg-white"
                />
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}