import React from 'react';

export const YouTubeIcon: React.FC<{ className?: string }> = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="2.5" y="5" width="19" height="14" rx="4" />
    <polygon points="10 9 15.5 12 10 15 10 9" fill="currentColor" stroke="none" />
  </svg>
);

export const TelegramIcon: React.FC<{ className?: string }> = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M21.2 4.4L2.9 11.5c-.8.3-.8 1.4.1 1.7l4.6 1.5 1.8 5.3c.2.7 1.1.9 1.6.3l2.6-2.8 4.7 3.4c.7.5 1.7.1 1.9-.8L22.6 5.6c.2-.9-.6-1.6-1.4-1.2z" />
    <path d="M8.2 14.6l9.6-6.6" />
  </svg>
);

export const TikTokIcon: React.FC<{ className?: string }> = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

export const DiscordIcon: React.FC<{ className?: string }> = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M18.9 5.3A15.4 15.4 0 0 0 15 4a10.6 10.6 0 0 0-.5 1.1 14.3 14.3 0 0 0-5 0A10.6 10.6 0 0 0 9 4a15.4 15.4 0 0 0-3.9 1.3C2.6 9 2 12.6 2.3 16.1A15.8 15.8 0 0 0 7 18.5c.4-.5.7-1.1 1-1.7-.6-.2-1.1-.5-1.6-.8l.4-.3a11.3 11.3 0 0 0 10.4 0l.4.3c-.5.3-1 .6-1.6.8.3.6.6 1.2 1 1.7a15.8 15.8 0 0 0 4.7-2.4c.4-4.1-.7-7.7-2.8-10.8z" />
    <circle cx="9.2" cy="12.5" r="1.15" fill="currentColor" stroke="none" />
    <circle cx="14.8" cy="12.5" r="1.15" fill="currentColor" stroke="none" />
  </svg>
);

export const GitHubIcon: React.FC<{ className?: string }> = ({ className = 'h-3.5 w-3.5' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

