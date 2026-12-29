import React from 'react';
import { Terminal } from 'lucide-react';
import { Lang, NavTab, translations } from '../i18n/translations';

interface NavbarProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onOpenTerminal: () => void;
}

const LANG_OPTIONS: { code: Lang; label: string }[] = [
  { code: 'ru', label: 'RU' },
  { code: 'en', label: 'EN' },
  { code: 'by', label: 'BY' },
];

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onChangeLang,
  activeTab,
  onSelectTab,
  onOpenTerminal,
}) => {
  const t = translations[lang].nav;

  const navItems: { id: NavTab; label: string }[] = [
    { id: 'home', label: t.home },
    { id: 'blog', label: t.blog },
    { id: 'distros', label: t.distros },
    { id: 'files', label: t.files },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/[0.07] bg-[#050505]/55 backdrop-blur-md">
      <div className="mx-auto flex max-w-[780px] items-center justify-between gap-1.5 px-3 py-2.5 sm:gap-2 sm:px-6">
        {/* Left/Center Navigation Links */}
        <nav aria-label="Primary" className="flex items-center gap-0.5 sm:gap-1.5">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative cursor-pointer whitespace-nowrap rounded-lg px-2 py-1 text-[11px] sm:px-2.5 sm:py-1.5 sm:text-[13px] font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-white/[0.11] text-white'
                    : 'text-[#888888] hover:bg-white/[0.05] hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Geeky Terminal Trigger + RU / EN / BY Switcher */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onOpenTerminal}
            title={t.terminalTooltip}
            aria-label={t.terminalTooltip}
            className="hidden sm:inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#0d0d0d]/85 px-2 py-1 font-mono-tech text-[11px] text-[#888888] transition-colors hover:border-white/25 hover:text-white"
          >
            <Terminal className="h-3 w-3" />
            <span>tty</span>
          </button>

          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center rounded-lg border border-white/[0.08] bg-[#0d0d0d]/85 p-0.5 font-mono-tech text-[10px] sm:text-[11px]"
          >
            {LANG_OPTIONS.map((opt) => {
              const selected = lang === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => onChangeLang(opt.code)}
                  className={`cursor-pointer rounded-md px-1.5 py-0.5 sm:px-2 transition-all duration-200 ${
                    selected
                      ? 'bg-white text-[#050505] font-semibold'
                      : 'text-[#888888] hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
};
