import React, { useEffect, useRef, useState } from 'react';
import { X, Terminal as TerminalIcon } from 'lucide-react';
import { WeatherType } from './BannerCanvas';

interface GeekTerminalModalProps {
  isOpen: boolean;
  onClose: () => void;
  age: number;
  minskTime: string;
  isBirthday: boolean;
  weather: WeatherType;
  onChangeWeather: (w: WeatherType) => void;
}

interface HistoryEntry {
  id: number;
  cmd?: string;
  output: string[];
}

export const GeekTerminalModal: React.FC<GeekTerminalModalProps> = ({
  isOpen,
  onClose,
  age,
  minskTime,
  isBirthday,
  weather,
  onChangeWeather,
}) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<HistoryEntry[]>([
    {
      id: 1,
      output: [
        'AyOS / NixOS tty1 — noctalia-wm session',
        'Type "help" to list available commands.',
      ],
    },
  ]);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const runCommand = (raw: string) => {
    const cmd = raw.trim();
    const lower = cmd.toLowerCase();
    if (!cmd) return;

    if (lower === 'clear') {
      setHistory([]);
      return;
    }

    if (lower === 'exit' || lower === 'q') {
      onClose();
      return;
    }

    let out: string[] = [];

    if (lower === 'help') {
      out = [
        'Available commands:',
        '  fastfetch      — hardware & OS summary',
        '  whoami         — short bio',
        '  cat noctalia   — inspect Noctalia WM config snippet',
        '  ffmpeg         — favorite lossless clip encode one-liner',
        '  weather snow   — switch banner to Minsk night snowfall',
        '  weather rain   — switch banner to night rain',
        '  clear          — clear terminal buffer',
        '  exit           — close terminal',
      ];
    } else if (lower === 'fastfetch' || lower === 'neofetch') {
      out = [
        'ayone@nixos-82k2',
        '----------------------------',
        `User     : Artya (Ayone), ${age} y.o.`,
        'Host     : Lenovo IdeaPad Gaming 3 (82K2)',
        'OS       : NixOS (x86_64)',
        'WM       : Tiling WM + Noctalia shell',
        'Phone    : iPhone 13, (Jailbreak) iPhone 7',
        `Time     : ${minskTime} (UTC+3 Minsk, Belarus)`,
        `Banner   : ${isBirthday ? 'birthday-confetti' : weather}`,
      ];
    } else if (lower === 'whoami') {
      out = [
        'Artya (a.k.a. Ayone) — Linux enthusiast, indie distro builder (AyOS),',
        'content creator (@ayonelinux), music school grad, and ffmpeg enjoyer.',
      ];
    } else if (lower.startsWith('cat')) {
      out = [
        '# ~/.config/noctalia/config.toml',
        '[theme]',
        'monochrome = true',
        'background = "#050505"',
        'surface    = "#0d0d0d"',
        'border     = "rgba(255, 255, 255, 0.08)"',
        'gaps_in    = 6',
        'gaps_out   = 12',
        'rounding   = 16',
      ];
    } else if (lower === 'ffmpeg') {
      out = [
        '$ ffmpeg -i raw_cut.mkv -c:v libx264 -preset slow -crf 18 -c:a copy out.mp4',
        'Clean encode, zero GUI bloat.',
      ];
    } else if (lower === 'weather snow') {
      onChangeWeather('snow');
      out = ['[ok] Banner weather set to: snow'];
    } else if (lower === 'weather rain') {
      onChangeWeather('rain');
      out = ['[ok] Banner weather set to: rain'];
    } else if (lower.startsWith('sudo rm')) {
      out = [
        'Nice try. NixOS immutable store stayed untouched; rolled back in 0.01s.',
      ];
    } else if (lower === 'ls') {
      out = ['ayos.iso   dotfiles/   noctalia.conf   scripts/   wallpapers/'];
    } else {
      out = [`zsh: command not found: ${cmd} (try "help")`];
    }

    setHistory((prev) => [
      ...prev,
      {
        id: Date.now() + Math.random(),
        cmd,
        output: out,
      },
    ]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const current = input;
    setInput('');
    runCommand(current);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[580px] overflow-hidden rounded-2xl border border-white/15 bg-[#0a0a0a] shadow-[0_24px_80px_rgba(0,0,0,0.9)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Minimal Linux WM titlebar (Noctalia monochrome style — no colored macOS dots) */}
        <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#0d0d0d] px-4 py-2.5 font-mono-tech text-xs text-[#888888]">
          <div className="flex items-center gap-2">
            <TerminalIcon className="h-3.5 w-3.5 text-white/80" />
            <span className="text-white/90">ayone@nixos:~</span>
            <span className="text-white/30">·</span>
            <span>noctalia-tty</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close terminal"
            className="cursor-pointer rounded-md p-1 text-[#888888] transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Output area */}
        <div className="max-h-[340px] min-h-[240px] overflow-y-auto p-4 font-mono-tech text-xs leading-relaxed">
          {history.map((entry) => (
            <div key={entry.id} className="mb-3 last:mb-1">
              {entry.cmd && (
                <div className="flex items-center gap-2 text-white">
                  <span className="text-[#888888]">[ayone@nixos ~]$</span>
                  <span>{entry.cmd}</span>
                </div>
              )}
              {entry.output.map((line, idx) => (
                <div key={idx} className="whitespace-pre-wrap text-[#9a9a9a]">
                  {line}
                </div>
              ))}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Quick preset chips + command input */}
        <div className="border-t border-white/[0.08] bg-[#080808] px-4 py-2.5">
          <div className="mb-2 flex flex-wrap gap-1.5">
            {['fastfetch', 'cat noctalia', 'ffmpeg', 'weather rain', 'weather snow'].map(
              (preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => runCommand(preset)}
                  className="cursor-pointer rounded border border-white/[0.08] bg-[#0d0d0d] px-2 py-0.5 font-mono-tech text-[10px] text-[#888888] transition-colors hover:border-white/25 hover:text-white"
                >
                  {preset}
                </button>
              )
            )}
          </div>
          <form onSubmit={handleSubmit} className="flex items-center gap-2 font-mono-tech text-xs">
            <span className="shrink-0 text-[#888888]">$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="type help..."
              className="w-full bg-transparent text-white placeholder-[#555555] outline-none"
            />
          </form>
        </div>
      </div>
    </div>
  );
};
