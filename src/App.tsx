import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Clock,
  CloudRain,
  CloudSnow,
  Code2,
  Cpu,
  Disc,
  Film,
  FolderOpen,
  Globe,
  Laptop,
  Layers,
  MapPin,
  Music,
  Smartphone,
  Terminal,
  Video,
  BookOpen,
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { BannerCanvas, WeatherType } from './components/BannerCanvas';
import { SpotlightCard } from './components/SpotlightCard';
import {
  MatrixIcon,
  TelegramIcon,
  TikTokIcon,
  YouTubeIcon,
} from './components/SocialIcons';
import { Footer } from './components/Footer';
import { GeekTerminalModal } from './components/GeekTerminalModal';
import { SubPages } from './components/SubPages';
import { NotFoundPage } from './pages/NotFoundPage';
import { Lang, NavTab, translations } from './i18n/translations';
import {
  calculateAge,
  getMinskDateInfo,
  isNaturalBirthday,
} from './lib/dateUtils';

function isKnownAppPath(): boolean {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  return ['/', '/blog', '/distros', '/distros.html', '/files'].includes(path);
}

export function App() {
  const [lang, setLang] = useState<Lang>('ru');
  const [isNotFound, setIsNotFound] = useState(() => !isKnownAppPath());
  const getTabFromPath = (): NavTab => {
    const path = window.location.pathname.replace(/\/+$/, '') || '/';
    if (path === '/blog') return 'blog';
    if (path === '/distros' || path === '/distros.html') return 'distros';
    if (path === '/files') return 'files';
    return 'home';
  };
  const [activeTab, setActiveTab] = useState<NavTab>(getTabFromPath);
  const [weather, setWeather] = useState<WeatherType>('snow');
  const [minskInfo, setMinskInfo] = useState(() => getMinskDateInfo());
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [activeActivityKey, setActiveActivityKey] = useState<string | null>(null);

  // Live Minsk UTC+3 clock update every second
  useEffect(() => {
    const id = window.setInterval(() => {
      setMinskInfo(getMinskDateInfo());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  // Keep the address bar in sync with the existing tab navigation.
  useEffect(() => {
    const handlePopState = () => {
      setActiveTab(getTabFromPath());
      setIsNotFound(!isKnownAppPath());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTab = (tab: NavTab) => {
    const paths: Record<NavTab, string> = {
      home: '/',
      blog: '/blog/',
      distros: '/distros.html',
      files: '/files/',
    };
    if (window.location.pathname !== paths[tab]) {
      window.history.pushState({ tab }, '', paths[tab]);
    }
    setActiveTab(tab);
    setIsNotFound(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Global Ctrl+K / Cmd+K shortcut to open Geek Terminal easter egg
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const age = calculateAge(minskInfo);
  // Birthday mode turns on by itself every year on 25 January (Minsk time).
  const isBirthday = isNaturalBirthday(minskInfo);

  const t = translations[lang];

  const activityTags = [
    { key: 'linux', label: t.activities.items.linux, note: t.activities.notes.linux, Icon: Terminal },
    { key: 'content', label: t.activities.items.content, note: t.activities.notes.content, Icon: Video },
    { key: 'design', label: t.activities.items.design, note: t.activities.notes.design, Icon: Layers },
    { key: 'vibecoding', label: t.activities.items.vibecoding, note: t.activities.notes.vibecoding, Icon: Code2 },
    { key: 'music', label: t.activities.items.music, note: t.activities.notes.music, Icon: Music },
    { key: 'editing', label: t.activities.items.editing, note: t.activities.notes.editing, Icon: Film },
  ] as const;

  const projectCards = [
    {
      id: 'ayos',
      name: t.projects.items.ayos.name,
      tag: t.projects.items.ayos.tag,
      desc: t.projects.items.ayos.desc,
      href: '/ayos/',
      Icon: Disc,
    },
    {
      id: 'files',
      name: t.projects.items.files.name,
      tag: t.projects.items.files.tag,
      desc: t.projects.items.files.desc,
      href: '/files/',
      Icon: FolderOpen,
    },
    {
      id: 'blog',
      name: t.projects.items.blog.name,
      tag: t.projects.items.blog.tag,
      desc: t.projects.items.blog.desc,
      href: '/blog/',
      Icon: BookOpen,
    },
  ];

  const socialLinks = [
    {
      id: 'youtube',
      name: t.socials.items.youtube.name,
      handle: t.socials.items.youtube.handle,
      desc: t.socials.items.youtube.desc,
      href: 'https://www.youtube.com/@ayonelinux',
      Icon: YouTubeIcon,
    },
    {
      id: 'telegram',
      name: t.socials.items.telegram.name,
      handle: t.socials.items.telegram.handle,
      desc: t.socials.items.telegram.desc,
      href: 'https://t.me/ayonelinux',
      Icon: TelegramIcon,
    },
    {
      id: 'tiktok',
      name: t.socials.items.tiktok.name,
      handle: t.socials.items.tiktok.handle,
      desc: t.socials.items.tiktok.desc,
      href: 'https://www.tiktok.com/@ayonelinux',
      Icon: TikTokIcon,
    },
    {
      id: 'matrix',
      name: t.socials.items.matrix.name,
      handle: t.socials.items.matrix.handle,
      desc: t.socials.items.matrix.desc,
      href: 'https://matrix.to/#/#ayonelinux:mozilla.org',
      Icon: MatrixIcon,
    },
  ];

  return isNotFound ? <NotFoundPage /> : (
    <div className="relative min-h-screen bg-[#050505] text-white selection:bg-white selection:text-[#050505]">
      {/* Subtle monochrome grain across the dark #050505 background */}
      <div aria-hidden="true" className="grain-overlay" />

      {/* Sticky Semi-Transparent Glass Navigation */}
      <Navbar
        lang={lang}
        onChangeLang={setLang}
        activeTab={activeTab}
        onSelectTab={navigateTab}
        onOpenTerminal={() => setTerminalOpen(true)}
      />

      {activeTab !== 'home' ? (
        <main className="relative z-10 min-h-[calc(100vh-180px)]">
          <SubPages
            tab={activeTab}
            lang={lang}
            onBackHome={() => navigateTab('home')}
          />
        </main>
      ) : (
        <main className="relative z-10 -mt-[52px]">
          {/* Top Atmospheric Monochrome Night City Banner + Live Canvas Snow/Rain/Confetti */}
          <div className="relative h-[300px] w-full overflow-hidden sm:h-[350px]">
            <img
              src="/banner.webp"
              alt="Monochrome night city atmosphere"
              className="h-full w-full object-cover object-center opacity-60 grayscale contrast-110 select-none"
            />

            {/* Multi-stop gradient smoothly dissolving the banner into #050505 */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(to bottom, rgba(5,5,5,0.28) 0%, rgba(5,5,5,0.44) 48%, rgba(5,5,5,0.88) 82%, #050505 100%)',
              }}
            />

            {/* Live HTML5 Canvas Snow / Rain / Birthday Silvery Confetti */}
            <BannerCanvas weather={weather} isBirthday={isBirthday} />

            {/* Subtle discreet monochrome weather switch in top-right of banner (below sticky navbar) */}
            <div className="absolute right-4 top-[64px] z-20 flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setWeather((w) => (w === 'snow' ? 'rain' : 'snow'))}
                title={weather === 'snow' ? t.hero.weatherSnow : t.hero.weatherRain}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/[0.1] bg-[#050505]/55 px-2.5 py-1 font-mono-tech text-[11px] text-white/60 backdrop-blur-md transition-all hover:border-white/25 hover:text-white"
              >
                {weather === 'snow' ? (
                  <CloudSnow className="h-3 w-3" />
                ) : (
                  <CloudRain className="h-3 w-3" />
                )}
                <span>{weather === 'snow' ? t.hero.weatherSnow : t.hero.weatherRain}</span>
              </button>
            </div>
          </div>

          {/* Centered Hero at the Seam of Banner & Background */}
          <section className="relative z-20 mx-auto -mt-16 flex max-w-[780px] flex-col items-center px-4 text-center sm:-mt-20 sm:px-6">
            {/* Square Avatar ./ava.png with 20px radius, dark frame, shadow, hover zoom & monochrome glow */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="group relative"
            >
              <div
                className={`relative h-[112px] w-[112px] overflow-hidden rounded-[20px] border-[4px] border-[#050505] bg-[#0a0a0a] transition-all duration-300 sm:h-[124px] sm:w-[124px] ${
                  isBirthday
                    ? 'avatar-bday-ring'
                    : 'shadow-[0_14px_38px_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.12)] group-hover:shadow-[0_16px_44px_rgba(0,0,0,0.95),0_0_32px_rgba(255,255,255,0.18),0_0_0_1px_rgba(255,255,255,0.32)]'
                }`}
              >
                <img
                  src="/ava.png"
                  alt="Artya (Ayone)"
                  className="h-full w-full scale-[1.07] object-cover grayscale transition-transform duration-500 ease-out group-hover:scale-[1.15]"
                />
              </div>
            </motion.div>

            {/* Main English Title (Always kept in English per spec) */}
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 font-display text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl"
            >
              Hi, my name is Artya!
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="mt-1.5 font-mono-tech text-sm text-[#888888]"
            >
              a.k.a. Ayone
            </motion.p>

            {/* Festive Glass Birthday Badge (Active on Jan 25 or ?bday=1) */}
            {isBirthday && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="bday-pulse-badge mt-4 inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/[0.07] px-4 py-1.5 text-xs font-medium text-white backdrop-blur-md sm:text-[13px]"
              >
                <span>{t.hero.birthdayBadge}</span>
              </motion.div>
            )}

            {/* Monochrome Hero Badges */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 flex flex-wrap items-center justify-center gap-2 font-mono-tech text-xs"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#0d0d0d] px-3 py-1 text-white/90">
                <span className="h-1.5 w-1.5 rounded-full bg-white/80" />
                <span>{age} y.o.</span>
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#0d0d0d] px-3 py-1 text-[#b8b8b8]">
                <Globe className="h-3 w-3 text-[#888888]" />
                <span>Belarus</span>
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#0d0d0d] px-3 py-1 text-[#b8b8b8]">
                <Terminal className="h-3 w-3 text-[#888888]" />
                <span>NixOS</span>
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#0d0d0d] px-3 py-1 text-[#b8b8b8]">
                <Clock className="h-3 w-3 text-[#888888]" />
                <span>UTC+3 Minsk</span>
                <span className="text-[#666666]">· {minskInfo.shortTime}</span>
              </span>
            </motion.div>
          </section>

          {/* Main Content Container */}
          <div className="mx-auto mt-12 max-w-[780px] space-y-12 px-4 sm:mt-14 sm:px-6">
            {/* BENTO GRID: About Me + Devices */}
            <section aria-label={t.bento.aboutTitle} className="grid grid-cols-1 gap-4 md:grid-cols-12">
              {/* About Card */}
              <SpotlightCard delay={0.05} className="md:col-span-6 p-6 flex flex-col justify-between">
                <div>
                  <div className="mb-3.5 flex items-center justify-between">
                    <h2 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#888888]">
                      // {t.bento.aboutTitle}
                    </h2>
                    <span className="font-mono-tech text-[11px] text-[#555555]">~/bio.md</span>
                  </div>
                  <p className="text-[14.5px] leading-[1.72] text-[#d4d4d4]">
                    {t.bento.aboutText}
                  </p>
                </div>

                {/* Geeky interactive terminal prompt inside About card */}
                <div className="mt-6 border-t border-white/[0.07] pt-3.5 flex items-center justify-between gap-2 font-mono-tech text-[11px]">
                  <span className="text-[#6e6e6e]">
                    wm: noctalia · zsh
                  </span>
                  <button
                    type="button"
                    onClick={() => setTerminalOpen(true)}
                    className="shrink-0 cursor-pointer rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 text-[#999999] transition-colors hover:border-white/25 hover:text-white"
                  >
                    $ {t.bento.aboutShellHint}
                  </button>
                </div>
              </SpotlightCard>

              {/* Devices Card */}
              <SpotlightCard delay={0.12} className="md:col-span-6 p-6">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#888888]">
                    // {t.bento.devicesTitle}
                  </h2>
                  <span className="font-mono-tech text-[11px] text-[#555555]">hw &amp; env</span>
                </div>

                <ul className="space-y-3.5">
                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-white/85">
                      <Laptop className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[13.5px] font-medium text-white">
                        {t.bento.devices.laptopName}
                      </div>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#888888]">
                        {t.bento.devices.laptopDesc}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-white/85">
                      <Smartphone className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[13.5px] font-medium text-white">
                        {t.bento.devices.phoneName}
                      </div>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#888888]">
                        {t.bento.devices.phoneDesc}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-white/85">
                      <Cpu className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[13.5px] font-medium text-white">
                        {t.bento.devices.osName}
                      </div>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#888888]">
                        {t.bento.devices.osDesc}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-white/85">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-[13.5px] font-medium text-white">
                        <span>{t.bento.devices.locName}</span>
                        <span className="font-mono-tech text-[11px] text-[#777777]">
                          [{minskInfo.timeString}]
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#888888]">
                        {t.bento.devices.locDesc}
                      </p>
                    </div>
                  </li>
                </ul>
              </SpotlightCard>
            </section>

            {/* WHAT I DO: Compact Ribbon of 6 Monochrome Tags with Icons */}
            <motion.section
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mb-3.5 flex items-center justify-between">
                <h2 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#888888]">
                  // {t.activities.title}
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {activityTags.map(({ key, label, Icon }) => {
                  const selected = activeActivityKey === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() =>
                        setActiveActivityKey((prev) => (prev === key ? null : key))
                      }
                      className={`group inline-flex cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-2 font-mono-tech text-xs transition-all duration-200 ${
                        selected
                          ? 'border-white/35 bg-white/[0.09] text-white shadow-[0_0_20px_rgba(255,255,255,0.06)]'
                          : 'border-white/[0.08] bg-[#0d0d0d] text-[#d0d0d0] hover:border-white/25 hover:bg-[#121212] hover:text-white'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 text-[#888888] transition-colors group-hover:text-white" />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Subtle expandable geek micro-note when clicking any tag */}
              {activeActivityKey && (
                <motion.div
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-2.5 rounded-xl border border-white/[0.08] bg-[#0d0d0d] px-3.5 py-2.5 font-mono-tech text-xs text-[#888888]"
                >
                  <span className="text-white/75">&gt; </span>
                  {activityTags.find((item) => item.key === activeActivityKey)?.note}
                </motion.div>
              )}
            </motion.section>

            {/* PROJECTS: 3-Card Grid (AyOS, Файлы, Блог) */}
            <section>
              <div className="mb-3.5 flex items-center justify-between">
                <h2 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#888888]">
                  // {t.projects.title}
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
                {projectCards.map(({ id, name, tag, desc, href, Icon }, idx) => (
                  <SpotlightCard
                    key={id}
                    as="a"
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    delay={idx * 0.07}
                    className="p-5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-white/90 transition-colors group-hover:border-white/20 group-hover:bg-white/[0.07]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-[#888888] transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-0.5 group-hover:text-white" />
                      </div>

                      <h3 className="mt-4 text-base font-semibold tracking-tight text-white">
                        {name}
                      </h3>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-[#888888]">
                        {desc}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-white/[0.06] font-mono-tech text-[11px] text-[#6e6e6e] truncate group-hover:text-[#9a9a9a] transition-colors">
                      {tag}
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            </section>

            {/* SOCIALS: 4 Link Buttons Grid (YouTube, Telegram, TikTok, Matrix) */}
            <section>
              <div className="mb-3.5 flex items-center justify-between">
                <h2 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#888888]">
                  // {t.socials.title}
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {socialLinks.map(({ id, name, handle, desc, href, Icon }, idx) => (
                  <SpotlightCard
                    key={id}
                    as="a"
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    delay={idx * 0.06}
                    className="px-4 py-3.5"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3.5">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-white/90 transition-colors group-hover:border-white/20 group-hover:bg-white/[0.08]">
                          <Icon className="h-[18px] w-[18px]" />
                        </span>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-baseline gap-1.5">
                            <span className="text-sm font-semibold text-white">
                              {name}
                            </span>
                            <span className="font-mono-tech text-xs text-[#888888]">
                              {handle}
                            </span>
                          </div>
                          <p className="mt-0.5 truncate text-xs text-[#888888]">
                            {desc}
                          </p>
                        </div>
                      </div>

                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#888888] transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-0.5 group-hover:text-white" />
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            </section>
          </div>
        </main>
      )}

      {/* Minimal footer */}
      <Footer lang={lang} />

      {/* Interactive Geek Terminal Modal Easter Egg */}
      <GeekTerminalModal
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        age={age}
        minskTime={minskInfo.timeString}
        isBirthday={isBirthday}
        weather={weather}
        onChangeWeather={setWeather}
      />
    </div>
  );
}

export default App;
