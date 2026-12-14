import React, { useState } from 'react';
import { ExternalLink, Copy, Check } from 'lucide-react';
import { JOURNAL_SOCIALS } from '../../data/journalData';

export default function SocialPage() {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopyUsername = async (id, handle) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(handle);
      } else {
        const tempInput = document.createElement('input');
        tempInput.value = handle;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }
      setCopiedId(id);
      setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 1800);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div className="journal-page-enter space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-ink pb-3">
        <div>
          <span className="font-mono text-xs font-bold uppercase tracking-wider bg-sky-200 text-ink border-2 border-ink px-2.5 py-0.5 inline-block mb-1.5">
            PAGE 03 · SOCIAL
          </span>
          <h3 className="font-heading font-bold text-2xl sm:text-3xl text-ink">
            Social &amp; Links
          </h3>
        </div>
        <span className="font-mono text-xs font-bold bg-cream text-ink border-2 border-ink px-3 py-1">
          3 AKUN TERHUBUNG
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {JOURNAL_SOCIALS.map((item) => {
          const isCopied = copiedId === item.id;

          return (
            <div
              key={item.id}
              className="bg-cream border-2 border-ink p-4 shadow-brutal-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`font-mono text-xs font-bold ${item.badgeColor} text-ink border-2 border-ink px-2.5 py-0.5`}
                  >
                    {item.platform}
                  </span>
                  <span className="font-mono text-sm font-bold text-ink">{item.handle}</span>
                </div>
                <p className="font-body text-sm text-ink/85 leading-relaxed">{item.description}</p>
              </div>

              {item.actionType === 'link' && item.url ? (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 font-heading font-bold text-xs sm:text-sm bg-accent hover:bg-accentHover text-ink border-2 border-ink px-4 py-2.5 shadow-brutal-sm shrink-0"
                >
                  <span>Buka {item.platform}</span>
                  <ExternalLink size={15} />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => handleCopyUsername(item.id, item.handle)}
                  className="inline-flex items-center justify-center gap-1.5 font-heading font-bold text-xs sm:text-sm bg-cardBg hover:bg-accent text-ink border-2 border-ink px-4 py-2.5 shadow-brutal-sm shrink-0"
                >
                  {isCopied ? (
                    <>
                      <Check size={15} />
                      <span>Tersalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={15} />
                      <span>Salin Username</span>
                    </>
                  )}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}