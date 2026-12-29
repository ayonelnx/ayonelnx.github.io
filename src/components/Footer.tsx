import React from 'react';
import { GitHubIcon } from './SocialIcons';
import { Lang } from '../i18n/translations';

interface FooterProps {
  lang: Lang;
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  void lang;

  return (
    <footer className="mt-16 border-t border-white/[0.08] bg-[#050505]/80">
      <div className="mx-auto flex max-w-[780px] flex-col items-center gap-4 px-4 py-8 text-center sm:px-6">
        <div className="flex items-center justify-center gap-1.5 font-mono-tech text-xs text-[#888888]">
          <span>© {new Date().getFullYear()}, Ayone</span>
          <span className="text-white/25">·</span>
          <a
            href="https://github.com/ayonelnx/ayonelnx.github.io"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1 text-[#888888] transition-colors hover:text-white"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            <span className="underline decoration-white/20 underline-offset-4 group-hover:decoration-white/70">
              GitHub
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
};
