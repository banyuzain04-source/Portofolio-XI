import React, { useState } from 'react';
import { Home, FolderKanban, User, Mail, Layers3 } from 'lucide-react';

// Daftar menu default (Home, Projects, About).
// Jika suatu saat kamu menambahkan section/halaman Contact, cukup tambahkan ke array ini.
const DEFAULT_NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'project', label: 'Projects', icon: FolderKanban },
  { id: 'about', label: 'About', icon: User },
  { id: 'stack', label: 'Stack', icon: Layers3 },
  // { id: 'contact', label: 'Contact', icon: Mail },
];

export default function FloatingDock({
  activeNav,
  onSelectNav,
  items = DEFAULT_NAV_ITEMS,
}) {
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocusInside, setHasFocusInside] = useState(false);

  const isExpanded = isHovered || hasFocusInside;

  return (
    <aside
      aria-label="Primary Navigation Dock"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setHasFocusInside(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setHasFocusInside(false);
        }
      }}
      className="fixed left-3 sm:left-5 top-1/2 -translate-y-1/2 z-40"
    >
      <nav
        className={`dock-panel shadow-dock bg-cardBg border-2 border-ink rounded-[4px] p-2 flex flex-col gap-2 overflow-hidden ${
          isExpanded ? 'w-44 sm:w-48' : 'w-14'
        }`}
      >
        {items.map((item) => {
          const IconComponent = item.icon || Mail;
          const isActive = activeNav === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectNav(item.id)}
              aria-current={isActive ? 'page' : undefined}
              title={!isExpanded ? item.label : undefined}
              className={`group w-full h-11 px-2.5 rounded-[3px] border-2 border-ink font-heading font-bold text-sm flex items-center gap-3 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-cream ${
                isActive
                  ? 'bg-accent text-ink'
                  : 'bg-cream text-ink hover:bg-accent/50'
              }`}
            >
              <span className="w-6 h-6 flex items-center justify-center shrink-0">
                <IconComponent size={19} strokeWidth={2.2} />
              </span>

              <span
                className={`dock-label whitespace-nowrap select-none ${
                  isExpanded
                    ? 'opacity-100 translate-x-0'
                    : 'opacity-0 -translate-x-2 pointer-events-none'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}