import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';

const siteLinks = [
  { href: '/', label: 'Главная' },
  { href: '/blog/', label: 'Блог' },
  { href: '/distros.html', label: 'Дистрибутивы' },
  { href: '/files/', label: 'Файлы' },
];

const easeOut = [0.16, 1, 0.3, 1] as const;

export const NotFoundPage: React.FC = () => (
  <div className="relative flex min-h-screen flex-col overflow-hidden bg-[#050505] text-white selection:bg-white selection:text-[#050505]">
    <div aria-hidden="true" className="grain-overlay" />
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_78%_58%,rgba(160,160,160,0.10),transparent_35%),radial-gradient(ellipse_at_10%_0%,rgba(255,255,255,0.045),transparent_35%)]" />

    <header className="relative z-10 border-b border-white/[0.07] bg-[#050505]/55 backdrop-blur-md">
      <div className="mx-auto flex max-w-[780px] items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <a href="/" className="flex items-center gap-2 font-semibold tracking-wide text-white"><span className="grid h-7 w-7 place-items-center rounded-lg border border-white/15 bg-white/[0.04] font-mono-tech text-xs">A</span><span>Ayone</span></a>
        <nav aria-label="Навигация" className="flex flex-wrap justify-end gap-1 sm:gap-1.5">
          {siteLinks.map((item) => <a key={item.href} href={item.href} className="rounded-lg px-2 py-1.5 text-[10px] text-white/55 transition-colors hover:bg-white/[0.06] hover:text-white sm:px-2.5 sm:text-xs">{item.label}</a>)}
        </nav>
      </div>
    </header>

    <main className="relative z-10 mx-auto flex w-full max-w-[780px] flex-1 items-center px-4 py-12 sm:px-6">
      <div className="grid w-full items-center gap-6 sm:grid-cols-[1.05fr_0.95fr] sm:gap-0">
        {/* Text block: staggered appearance */}
        <motion.section
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } }}
          className="relative z-10 pb-3 sm:py-10"
        >
          <motion.div
            variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: easeOut } } }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.035] px-3 py-1.5 font-mono-tech text-[10px] tracking-[0.15em] text-white/55"
          >
            <motion.span
              variants={{ hidden: { opacity: 0, scale: 0.4 }, show: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: easeOut } } }}
              className="h-1.5 w-1.5 rounded-full bg-white/70"
            /> HTTP 404 · PAGE NOT FOUND
          </motion.div>

          <motion.p
            variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: easeOut } } }}
            className="mb-2 font-mono-tech text-xs text-white/35"
          >
            [ route_not_found ]
          </motion.p>

          <motion.h1
            variants={{ hidden: { opacity: 0, y: 26 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOut } } }}
            className="font-display text-4xl font-extrabold leading-[1.03] tracking-[-0.06em] text-white sm:text-5xl"
          >
            Такой страницы<br />не существует<span className="text-white/35">.</span>
          </motion.h1>

          <motion.p
            variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut } } }}
            className="mt-5 max-w-[390px] text-sm leading-7 text-white/55"
          >
            Похоже, ссылка устарела или адрес был введён с ошибкой. Здесь ничего нет — вернись на главную и продолжай оттуда.
          </motion.p>

          <motion.div
            variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut } } }}
            className="mt-7 flex flex-wrap items-center gap-4"
          >
            <a href="/" className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white px-4 py-2.5 text-xs font-semibold text-[#050505] transition-transform hover:-translate-y-0.5">
              <ArrowLeft className="h-3.5 w-3.5" /> Вернуться на главную
            </a>
            <a href="https://github.com/ayonelnx/ayonelnx.github.io" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] text-white/35 transition-colors hover:text-white/75">
              Source <ArrowUpRight className="h-3 w-3" />
            </a>
          </motion.div>
        </motion.section>

        {/* Monochrome mascot: slides in from the right, then floats gently */}
        <motion.div
          initial={{ opacity: 0, x: 72, scale: 0.9, rotate: 3 }}
          animate={{ opacity: 1, x: 0, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.15, ease: easeOut }}
          className="relative mx-auto flex w-full max-w-[360px] items-end justify-center sm:-ml-8 sm:max-w-[390px]"
        >
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.5, ease: easeOut }}
            className="absolute bottom-[12%] left-[12%] h-28 w-28 rounded-full bg-white/[0.07] blur-3xl"
          />
          <motion.img
            src="/404-mascot.webp"
            alt="Монохромный маскот Ayone смотрит направо"
            initial={{ y: 14 }}
            animate={{ y: [0, -7, 0] }}
            transition={{ y: { duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1.1 } }}
            className="relative z-10 block max-h-[460px] w-full object-contain grayscale drop-shadow-[0_16px_38px_rgba(255,255,255,0.09)]"
          />
        </motion.div>
      </div>
    </main>

    <footer className="relative z-10 border-t border-white/[0.07] px-4 py-5 text-center font-mono-tech text-[10px] text-white/30">
      © {new Date().getFullYear()} Ayone · 404 / nothing to see here
    </footer>
  </div>
);
