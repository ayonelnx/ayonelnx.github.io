import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  CircleDot,
  Code2,
  Download,
  Layers3,
  TerminalSquare,
} from 'lucide-react';
import { BannerCanvas } from '../components/BannerCanvas';
import { SpotlightCard } from '../components/SpotlightCard';

const GITHUB_RELEASES = 'https://github.com/AyOS-Linux/ayosiso/releases';
const GITHUB_SOURCE = 'https://github.com/AyOS-Linux/ayosiso';

type AyOSPageKind = 'home' | 'docs' | 'reconstruction' | 'installation';

function getPageKind(): AyOSPageKind {
  const path = window.location.pathname.replace(/\/+$/, '');
  if (path.endsWith('/docs/reconstruction.html')) return 'reconstruction';
  if (path.endsWith('/docs/installation.html')) return 'installation';
  if (path.endsWith('/docs')) return 'docs';
  return 'home';
}

const docsLinks = [
  {
    href: '/ayos/docs/reconstruction.html',
    label: 'План реконструкции 2027',
    description: 'Порядок перехода на NixOS, сборки Lumi и дальнейшей разработки AyWM и AyUI.',
    icon: Layers3,
    tag: 'ROADMAP',
  },
  {
    href: '/ayos/docs/installation.html',
    label: 'Релизы и установка',
    description: 'Где смотреть текущие образы, заметки к релизам и важные предупреждения.',
    icon: Download,
    tag: 'GETTING STARTED',
  },
];

const phases = [
  {
    number: '01',
    title: 'Переход дистрибутива на NixOS',
    description: 'Сначала будет переписана основа AyOS: система сборки, декларативная конфигурация и воспроизводимый способ описывать систему.',
    status: 'Первый этап',
    icon: TerminalSquare,
  },
  {
    number: '02',
    title: 'Сборка Lumi',
    description: 'После переноса основы начнётся работа над Lumi — собственной оболочкой и пользовательским окружением проекта.',
    status: 'После NixOS',
    icon: Layers3,
  },
  {
    number: '03',
    title: 'AyWM и AyUI',
    description: 'Затем начнётся работа над оконным менеджером AyWM и интерфейсной оболочкой AyUI как следующими частями экосистемы.',
    status: 'Будущие планы',
    icon: Code2,
  },
];

const eyebrowClass = 'font-mono-tech text-xs uppercase tracking-[0.14em] text-[#888888]';
const secondaryButton =
  'inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:border-white/30 hover:bg-white/[0.08]';
const primaryButton =
  'inline-flex items-center gap-2 rounded-xl border border-white bg-white px-4 py-2.5 text-xs font-semibold text-[#050505] transition-transform hover:-translate-y-0.5';

const Header: React.FC<{ active: AyOSPageKind }> = ({ active }) => (
  <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#050505]/55 backdrop-blur-md">
    <div className="mx-auto flex max-w-[780px] items-center justify-between gap-2 px-3 py-2.5 sm:px-6">
      <a href="/ayos/" className="group flex shrink-0 items-center gap-2.5">
        <span className="grid h-7 w-7 place-items-center rounded-lg border border-white/15 bg-white/[0.04] transition-colors group-hover:border-white/40">
          <img src="/ayos-logo.svg" alt="AyOS" className="h-4 w-4" />
        </span>
        <span className="flex flex-col leading-none">
          <strong className="text-sm tracking-wide text-white">AyOS</strong>
          <small className="mt-0.5 font-mono-tech text-[9px] uppercase tracking-[0.16em] text-[#666666]">by Ayone</small>
        </span>
      </a>
      <nav className="flex items-center gap-0.5 sm:gap-1.5" aria-label="AyOS navigation">
        <a href="/ayos/" aria-current={active === 'home' ? 'page' : undefined} className={`rounded-lg px-2 py-1.5 text-[11px] font-medium transition-colors sm:px-2.5 sm:text-[13px] ${active === 'home' ? 'bg-white/[0.11] text-white' : 'text-[#888888] hover:bg-white/[0.05] hover:text-white'}`}>Обзор</a>
        <a href="/ayos/docs/" aria-current={active === 'docs' ? 'page' : undefined} className={`rounded-lg px-2 py-1.5 text-[11px] font-medium transition-colors sm:px-2.5 sm:text-[13px] ${active === 'docs' || active === 'reconstruction' || active === 'installation' ? 'bg-white/[0.11] text-white' : 'text-[#888888] hover:bg-white/[0.05] hover:text-white'}`}>Документация</a>
      </nav>
      <a href={GITHUB_RELEASES} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#0d0d0d]/85 px-2.5 py-1.5 font-mono-tech text-[10px] text-[#888888] transition-colors hover:border-white/25 hover:text-white sm:px-3">
        GitHub <ArrowUpRight className="h-3 w-3" />
      </a>
    </div>
  </header>
);

const Footer: React.FC = () => (
  <footer className="mt-16 border-t border-white/[0.08] bg-[#050505]/80">
    <div className="mx-auto flex max-w-[780px] flex-col items-center gap-3 px-4 py-8 text-center font-mono-tech text-xs text-[#888888] sm:px-6">
      <span>© {new Date().getFullYear()} · AyOS / Ayone</span>
      <a href="/" className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
        <ArrowLeft className="h-3.5 w-3.5" /> На сайт Ayone
      </a>
    </div>
  </footer>
);

const Eyebrow: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className={`mb-3 inline-flex items-center gap-2 ${eyebrowClass}`}>
    <span className="h-1.5 w-1.5 rounded-full bg-white/70" />{children}
  </div>
);

const DocsCards: React.FC = () => (
  <div className="grid gap-3.5 sm:grid-cols-2">
    {docsLinks.map(({ href, label, description, icon: Icon, tag }) => (
      <SpotlightCard key={href} as="a" href={href} className="p-5">
        <div className="mb-5 flex items-center justify-between">
          <span className="grid h-9 w-9 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-white/90"><Icon className="h-4 w-4" /></span>
          <span className="font-mono-tech text-[10px] tracking-wider text-[#666666]">{tag}</span>
        </div>
        <h3 className="text-sm font-semibold text-white">{label}</h3>
        <p className="mt-2 text-xs leading-relaxed text-[#888888]">{description}</p>
        <span className="mt-5 inline-flex items-center gap-2 font-mono-tech text-[11px] text-[#9a9a9a]">Открыть <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" /></span>
      </SpotlightCard>
    ))}
  </div>
);

/* Full-bleed hero banner: spans the whole viewport width and slides
   behind the sticky header, exactly like the portfolio home banner. */
const HeroBanner: React.FC = () => (
  <section className="relative -mt-[52px] h-[380px] w-full overflow-hidden sm:h-[440px]">
    <img src="/banner.webp" alt="Заснеженный ночной город" className="absolute inset-0 h-full w-full select-none object-cover object-center opacity-60 grayscale contrast-110" />
    <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(5,5,5,0.28) 0%, rgba(5,5,5,0.46) 48%, rgba(5,5,5,0.88) 84%, #050505 100%)' }} />
    <BannerCanvas weather="snow" isBirthday={false} />
    <div className="relative z-10 mx-auto flex h-full max-w-[780px] flex-col justify-end px-4 pb-10 pt-24 sm:px-6">
      <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-white/[0.12] bg-[#050505]/60 px-3 py-1.5 font-mono-tech text-[10px] tracking-wide text-white/70 backdrop-blur-md">
        <CircleDot className="h-3 w-3" /> LINUX PROJECT · RECONSTRUCTION PLANNED
      </div>
      <Eyebrow>AyOS / Independent Linux project</Eyebrow>
      <h1 className="font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.05em] text-white sm:text-6xl">
        AyOS<span className="text-white/40">.</span><br /><span className="text-[#b8b8b8]">Своя система.</span>
      </h1>
      <p className="mt-4 max-w-xl text-sm leading-7 text-[#b8b8b8] sm:text-[15px]">
        Независимый Linux-проект Ayone. С начала 2027 года готовится реконструкция: сначала переход на NixOS, затем собственная оболочка Lumi, а позже — AyWM и AyUI.
      </p>
      <div className="mt-6 flex flex-wrap gap-2.5">
        <a href="/ayos/docs/" className={primaryButton}>Документация <ArrowUpRight className="h-3.5 w-3.5" /></a>
        <a href="/ayos/docs/reconstruction.html" className={secondaryButton}>План 2027 <ArrowRight className="h-3.5 w-3.5" /></a>
      </div>
      <div className="mt-6 flex flex-wrap gap-2 font-mono-tech text-[10px] text-[#888888]">
        <span className="rounded-full border border-white/[0.1] bg-[#0d0d0d]/70 px-2.5 py-1">NixOS planned base</span>
        <span className="rounded-full border border-white/[0.1] bg-[#0d0d0d]/70 px-2.5 py-1">x86_64</span>
        <span className="rounded-full border border-white/[0.1] bg-[#0d0d0d]/70 px-2.5 py-1">Ayone project</span>
      </div>
    </div>
  </section>
);

const HomePage: React.FC = () => (
  <>
    <section>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div><Eyebrow>Reconstruction notice</Eyebrow><h2 className="font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">Большое обновление с 2027 года</h2></div>
        <span className="rounded-full border border-white/[0.1] bg-white/[0.03] px-2.5 py-1 font-mono-tech text-[10px] text-white/70">PLANNED · 2027</span>
      </div>
      <SpotlightCard className="p-5 sm:p-6">
        <p className="max-w-3xl text-sm leading-7 text-[#b8b8b8]">
          С начала 2027 года начнётся реконструкция AyOS. Последовательность проекта зафиксирована: сначала переписывается дистрибутив на NixOS, после этого собирается Lumi, и только затем начинается работа над AyWM и AyUI. Это план разработки, а не обещание готовых релизов к определённым датам.
        </p>
        <div className="mt-5 grid gap-2.5 sm:grid-cols-3">
          {phases.map((phase) => (
            <div key={phase.number} className="rounded-xl border border-white/[0.08] bg-[#050505] p-3.5">
              <span className="font-mono-tech text-[10px] text-[#777777]">{phase.number} / {phase.status}</span>
              <p className="mt-2 text-xs font-semibold leading-relaxed text-white">{phase.title}</p>
            </div>
          ))}
        </div>
      </SpotlightCard>
    </section>

    <section className="mt-10">
      <div className="mb-4"><Eyebrow>Project components</Eyebrow><h2 className="font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">Из чего будет состоять AyOS</h2></div>
      <div className="grid gap-3.5 sm:grid-cols-3">
        <SpotlightCard className="p-4"><span className="font-mono-tech text-[10px] text-[#888888]">BASE / 01</span><h3 className="mt-3 text-sm font-semibold text-white">NixOS</h3><p className="mt-2 text-xs leading-relaxed text-[#888888]">Новая декларативная основа дистрибутива. Первый этап реконструкции.</p></SpotlightCard>
        <SpotlightCard className="p-4"><span className="font-mono-tech text-[10px] text-[#888888]">SHELL / 02</span><h3 className="mt-3 text-sm font-semibold text-white">Lumi</h3><p className="mt-2 text-xs leading-relaxed text-[#888888]">Собственная оболочка, над которой планируется работа после переноса основы.</p></SpotlightCard>
        <SpotlightCard className="p-4"><span className="font-mono-tech text-[10px] text-[#888888]">DESKTOP / 03</span><h3 className="mt-3 text-sm font-semibold text-white">AyWM / AyUI</h3><p className="mt-2 text-xs leading-relaxed text-[#888888]">Будущие проекты оконного менеджера и интерфейсной оболочки.</p></SpotlightCard>
      </div>
    </section>

    <section className="mt-10">
      <div className="mb-4"><Eyebrow>Read the docs</Eyebrow><h2 className="font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">Документация</h2></div>
      <DocsCards />
    </section>

    <SpotlightCard as="a" href={GITHUB_SOURCE} target="_blank" rel="noopener noreferrer" className="mt-10 flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
      <div>
        <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#666666]">Source code</p>
        <h2 className="mt-1 text-sm font-semibold text-white">AyOS-Linux / ayosiso</h2>
        <p className="mt-1 text-xs text-[#888888]">Исходный проект и текущие публикации.</p>
      </div>
      <span className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.04] px-3 py-2 text-xs text-white">GitHub <ArrowUpRight className="h-3.5 w-3.5" /></span>
    </SpotlightCard>
  </>
);

const DocsIndex: React.FC = () => (
  <>
    <div className="mb-8 max-w-2xl"><Eyebrow>AyOS / Documentation</Eyebrow><h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">Документация</h1><p className="mt-3 text-sm leading-7 text-[#888888]">Небольшой справочник по проекту AyOS. По мере реконструкции документация будет дополняться и обновляться.</p></div>
    <DocsCards />
    <div className="mt-7 flex items-start gap-3 rounded-xl border border-white/[0.08] bg-[#0d0d0d] p-4">
      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-white/80" />
      <div><strong className="text-xs font-semibold text-white">Статус документации</strong><p className="mt-1 text-xs leading-relaxed text-[#888888]">План реконструкции опубликован. Технические инструкции для новой NixOS-основы появятся после начала первого этапа.</p></div>
    </div>
  </>
);

const ReconstructionDoc: React.FC = () => (
  <>
    <div className="mb-7"><Eyebrow>AyOS Docs / Roadmap</Eyebrow><h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">Реконструкция AyOS</h1><p className="mt-3 max-w-2xl text-sm leading-7 text-[#888888]">План работ начинается с 2027 года. Этапы идут в определённом порядке: основа дистрибутива, оболочка, затем инструменты рабочего стола.</p></div>
    <div className="mb-6 rounded-xl border border-white/[0.1] bg-white/[0.03] p-4">
      <span className="font-mono-tech text-[10px] tracking-wider text-white/70">START WINDOW · EARLY 2027</span>
      <p className="mt-2 text-sm leading-relaxed text-[#b8b8b8]">Реконструкция запланирована с начала 2027 года. Это ориентир начала работ; точные даты релизов пока не объявлены.</p>
    </div>
    <div className="space-y-3">
      {phases.map((phase) => {
        const Icon = phase.icon;
        return (
          <SpotlightCard key={phase.number} className="p-4 sm:p-5">
            <div className="flex gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] font-mono-tech text-xs text-white">{phase.number}</div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <Icon className="h-3.5 w-3.5 text-white/70" />
                  <h2 className="text-sm font-semibold text-white">{phase.title}</h2>
                  <span className="rounded-full border border-white/[0.1] px-2 py-0.5 font-mono-tech text-[10px] text-[#777777]">{phase.status}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#888888]">{phase.description}</p>
              </div>
            </div>
          </SpotlightCard>
        );
      })}
    </div>
    <div className="mt-7 flex flex-wrap items-center gap-2 font-mono-tech text-xs text-[#888888]">
      <ArrowLeft className="h-3 w-3" /><a className="hover:text-white" href="/ayos/docs/">Все документы</a><span className="text-white/25">/</span><a className="hover:text-white" href="/ayos/">AyOS</a>
    </div>
  </>
);

const InstallationDoc: React.FC = () => (
  <>
    <div className="mb-7"><Eyebrow>AyOS Docs / Getting started</Eyebrow><h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">Релизы и установка</h1><p className="mt-3 max-w-2xl text-sm leading-7 text-[#888888]">Ссылки на текущие публикации и важная информация о будущем изменении основы дистрибутива.</p></div>
    <SpotlightCard className="p-5">
      <h2 className="text-sm font-semibold text-white">Текущие публикации</h2>
      <p className="mt-2 text-xs leading-relaxed text-[#888888]">Исторические образы AyOS и исходники доступны в GitHub Releases. Перед установкой проверяй описание конкретного релиза и его дату.</p>
      <a href={GITHUB_RELEASES} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.04] px-3 py-2 text-xs text-white transition-colors hover:border-white/30 hover:bg-white/[0.08]">Открыть GitHub Releases <ArrowUpRight className="h-3.5 w-3.5" /></a>
    </SpotlightCard>
    <SpotlightCard className="mt-3.5 p-5">
      <p className="font-mono-tech text-[10px] uppercase tracking-wider text-white/70">Важно · Planned migration</p>
      <p className="mt-2 text-xs leading-relaxed text-[#888888]">С начала 2027 года основа проекта должна измениться: сначала AyOS будет переписан на NixOS. Поэтому старые инструкции и образы могут не соответствовать будущей архитектуре. Новое руководство по установке будет добавлено после подготовки NixOS-сборки.</p>
    </SpotlightCard>
  </>
);

export const AyOSPage: React.FC = () => {
  const page = getPageKind();
  const content = page === 'docs' ? <DocsIndex /> : page === 'reconstruction' ? <ReconstructionDoc /> : page === 'installation' ? <InstallationDoc /> : <HomePage />;
  const pageTitle = page === 'reconstruction' ? 'Реконструкция 2027 — AyOS Docs' : page === 'installation' ? 'Релизы и установка — AyOS Docs' : page === 'docs' ? 'Документация — AyOS' : 'AyOS — Linux distribution';

  React.useEffect(() => {
    document.title = pageTitle;
  }, [pageTitle]);

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-white selection:text-[#050505]">
      <div aria-hidden="true" className="grain-overlay" />
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_12%_0%,rgba(255,255,255,0.05),transparent_35%),radial-gradient(ellipse_at_90%_65%,rgba(255,255,255,0.035),transparent_34%)]" />
      <div className="relative z-10">
        <Header active={page} />
        {page === 'home' && <HeroBanner />}
        <main className="mx-auto max-w-[780px] px-4 pb-8 pt-8 sm:px-6 sm:pb-12">{content}</main>
        <Footer />
      </div>
    </div>
  );
};
