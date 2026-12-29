import React, { ReactNode } from 'react';

interface MarkdownContentProps {
  content: string;
}

function safeHref(value: string): string | null {
  try {
    const url = new URL(value, window.location.origin);
    return ['http:', 'https:', 'mailto:'].includes(url.protocol) ? value : null;
  } catch {
    return value.startsWith('/') ? value : null;
  }
}

function renderInline(text: string): ReactNode[] {
  const tokenPattern = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;
  const parts = text.split(tokenPattern).filter(Boolean);

  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={index} className="font-semibold text-white">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return <code key={index} className="rounded bg-white/[0.07] px-1.5 py-0.5 font-mono-tech text-[0.9em] text-white/90">{part.slice(1, -1)}</code>;
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return <em key={index}>{part.slice(1, -1)}</em>;
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const href = safeHref(link[2]);
      return href ? (
        <a key={index} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener noreferrer' : undefined} className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
          {link[1]}
        </a>
      ) : <span key={index}>{link[1]}</span>;
    }
    return <React.Fragment key={index}>{part}</React.Fragment>;
  });
}

export const MarkdownContent: React.FC<MarkdownContentProps> = ({ content }) => {
  const lines = content.replace(/\r/g, '').split('\n');
  const blocks: ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i += 1;
      continue;
    }

    if (line.startsWith('```')) {
      const language = line.slice(3).trim();
      const code: string[] = [];
      i += 1;
      while (i < lines.length && !lines[i].startsWith('```')) code.push(lines[i++]);
      i += 1;
      blocks.push(
        <pre key={`code-${i}`} className="my-5 overflow-x-auto rounded-xl border border-white/[0.08] bg-black/50 p-4 text-xs leading-relaxed text-white/85">
          {language && <div className="mb-2 font-mono-tech text-[10px] uppercase tracking-wider text-white/35">{language}</div>}
          <code>{code.join('\n')}</code>
        </pre>
      );
      continue;
    }

    const heading = line.match(/^(#{1,4})\s+(.+)$/);
    if (heading) {
      const level = heading[1].length;
      const text = heading[2];
      const className = level === 1
        ? 'mb-4 mt-7 text-2xl font-bold tracking-tight text-white'
        : level === 2
          ? 'mb-3 mt-7 text-xl font-semibold text-white'
          : 'mb-2 mt-5 text-base font-semibold text-white';
      blocks.push(React.createElement(`h${level}`, { key: `h-${i}`, className }, renderInline(text)));
      i += 1;
      continue;
    }

    if (/^\s*([-*_])\1\1+\s*$/.test(line)) {
      blocks.push(<hr key={`hr-${i}`} className="my-6 border-white/10" />);
      i += 1;
      continue;
    }

    const image = line.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (image) {
      const src = safeHref(image[2]);
      if (src) {
        blocks.push(
          <figure key={`img-${i}`} className="my-5">
            <img src={src} alt={image[1]} loading="lazy" className="max-h-[520px] w-full rounded-xl border border-white/[0.08] object-contain" />
            {image[1] && <figcaption className="mt-2 text-center text-xs text-white/40">{image[1]}</figcaption>}
          </figure>
        );
      }
      i += 1;
      continue;
    }

    if (/^\s*[-*+]\s+/.test(line)) {
      const items: ReactNode[] = [];
      while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) {
        items.push(<li key={`li-${i}`} className="pl-1">{renderInline(lines[i].replace(/^\s*[-*+]\s+/, ''))}</li>);
        i += 1;
      }
      blocks.push(<ul key={`ul-${i}`} className="my-4 list-disc space-y-2 pl-6 text-sm leading-relaxed text-white/75">{items}</ul>);
      continue;
    }

    if (/^\s*\d+[.)]\s+/.test(line)) {
      const items: ReactNode[] = [];
      while (i < lines.length && /^\s*\d+[.)]\s+/.test(lines[i])) {
        items.push(<li key={`oli-${i}`} className="pl-1">{renderInline(lines[i].replace(/^\s*\d+[.)]\s+/, ''))}</li>);
        i += 1;
      }
      blocks.push(<ol key={`ol-${i}`} className="my-4 list-decimal space-y-2 pl-6 text-sm leading-relaxed text-white/75">{items}</ol>);
      continue;
    }

    if (line.startsWith('>')) {
      const quote: string[] = [];
      while (i < lines.length && lines[i].startsWith('>')) quote.push(lines[i++].replace(/^>\s?/, ''));
      blocks.push(<blockquote key={`quote-${i}`} className="my-5 border-l-2 border-white/25 pl-4 text-sm italic leading-relaxed text-white/60">{quote.map((row) => <p key={row}>{renderInline(row)}</p>)}</blockquote>);
      continue;
    }

    const paragraph = [line];
    i += 1;
    while (i < lines.length && lines[i].trim() && !/^(#{1,4}\s|```|\s*[-*+]\s+|\s*\d+[.)]\s+|>)/.test(lines[i])) {
      paragraph.push(lines[i]);
      i += 1;
    }
    blocks.push(<p key={`p-${i}`} className="my-3 text-sm leading-7 text-white/75">{renderInline(paragraph.join(' '))}</p>);
  }

  return <div className="markdown-content">{blocks}</div>;
};
