import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Download,
  Eye,
  FileCode2,
  FileText,
  FolderOpen,
  Heart,
  Image as ImageIcon,
  RefreshCw,
  Search,
  ThumbsDown,
  TrendingDown,
  X,
} from 'lucide-react';
import { Lang, NavTab, translations } from '../i18n/translations';
import { SpotlightCard } from './SpotlightCard';
import { MarkdownContent } from './MarkdownContent';
import {
  BlogPostIndexItem,
  ContentIndex,
  FileIndexItem,
  formatFileSize,
  getRawContentUrl,
  loadContentIndex,
  loadTextFile,
} from '../lib/githubContent';

interface SubPagesProps {
  tab: Exclude<NavTab, 'home'>;
  lang: Lang;
  onBackHome: () => void;
}

const pageShell = 'mx-auto max-w-[780px] px-4 pt-10 pb-16 sm:px-6';
const secondaryButton = 'inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/[0.08] bg-[#0d0d0d] px-3.5 py-2 text-xs text-[#888888] transition-colors hover:border-white/25 hover:text-white';
const eyebrow = 'mb-2 inline-flex items-center gap-2 font-mono-tech text-xs text-[#888888]';

const DistroPage: React.FC<{ lang: Lang; onBackHome: () => void }> = ({ lang, onBackHome }) => {
  const labels = {
    ru: {
      subtitle: 'Субъективно и без претензий на истину. Это перенос оценок с текущей версии страницы ayone.is-a.dev/distros.html, а не универсальный технический рейтинг.',
      groups: [
        { title: 'Любимые', note: 'На чём сижу с удовольствием', Icon: Heart },
        { title: 'Нелюбимые', note: 'Личный антирейтинг, не суди строго', Icon: ThumbsDown },
        { title: 'Недооценённые', note: 'Мало кто говорит, а зря', Icon: Eye },
        { title: 'Переоценённые', note: 'Хайпа больше, чем смысла', Icon: TrendingDown },
      ],
      subjective: 'Субъективная оценка',
      notice: 'Мнение — дело личное. Один и тот же дистрибутив может встречаться в разных категориях, потому что здесь оцениваются разные стороны: симпатия, недооценённость и хайп.',
      sourceLabel: 'Источник · GitHub',
      ayosTitle: 'Отдельный проект — AyOS',
      ayosText: 'С начала 2027 года планируется реконструкция дистрибутива: переход на NixOS, затем сборка Lumi, после чего — работа над AyWM и AyUI.',
      openAyos: 'Открыть сайт AyOS',
    },
    en: {
      subtitle: 'My personal impressions of Linux distributions. These are subjective categories, not a universal ranking.',
      groups: [
        { title: 'Favorites', note: 'Distros I enjoy returning to', Icon: Heart },
        { title: 'Not for me', note: 'Distros that did not fit my workflow', Icon: ThumbsDown },
        { title: 'Underrated', note: 'Deserve more attention', Icon: Eye },
        { title: 'Overrated', note: 'More hype than value for my use', Icon: TrendingDown },
      ],
      subjective: 'Personal take',
      notice: 'A matter of opinion. The same distribution can appear in different categories, because different sides are rated here: liking, being underrated and hype.',
      sourceLabel: 'Source · GitHub',
      ayosTitle: 'A separate project — AyOS',
      ayosText: 'A reconstruction is planned from early 2027: move to NixOS, build Lumi, and then work on AyWM and AyUI.',
      openAyos: 'Open AyOS website',
    },
    by: {
      subtitle: 'Маё суб’ектыўнае ўражанне ад дыстрыбутываў Linux. Гэта асабістыя катэгорыі, а не ўніверсальны рэйтынг.',
      groups: [
        { title: 'Улюбёныя', note: 'Дыстрыбутывы, да якіх вяртаюся', Icon: Heart },
        { title: 'Не мае', note: 'Тое, што мне не падышло', Icon: ThumbsDown },
        { title: 'Недацэненыя', note: 'Заслугоўваюць больш увагі', Icon: Eye },
        { title: 'Пераацэненыя', note: 'Больш шуму, чым карысці для мяне', Icon: TrendingDown },
      ],
      subjective: 'Асабістае меркаванне',
      notice: 'Меркаванне — справа асабістае. Той жа дыстрыбутыў можа трапіць у розныя катэгорыі, бо тут ацэньваюцца розныя бакі: сімпатыя, недаацэненасць і хайп.',
      sourceLabel: 'Крыніца · GitHub',
      ayosTitle: 'Асобны праект — AyOS',
      ayosText: 'З пачатку 2027 года плануецца рэканструкцыя дыстрыбутыва: пераход на NixOS, затым зборка Lumi, пасля чаго — праца над AyWM і AyUI.',
      openAyos: 'Адкрыць сайт AyOS',
    },
  }[lang];

  const groups = [
    {
      id: 'love',
      items: [
        { name: 'NixOS', based: 'independent · nix', verdict: 'Основная система', description: 'Декларативная конфигурация, откаты системы, один файл описывает всю машину.' },
        { name: 'Arch Linux', based: 'independent · pacman', verdict: 'Вторая система', description: 'Rolling release, AUR, лучшая вики, ничего лишнего из коробки.' },
        { name: 'CachyOS', based: 'Arch-based · pacman', verdict: 'Для игр и скорости', description: 'Оптимизированные под x86-64-v3 пакеты, свежее ядро, производительность из коробки.' },
      ],
    },
    {
      id: 'dislike',
      items: [
        { name: 'Ubuntu', based: 'Debian-based · apt + snap', verdict: 'Не моё', description: 'Snap насильно, телеметрия, решения Canonical, которые нравятся только Canonical.' },
      ],
    },
    {
      id: 'underrated',
      items: [
        { name: 'NixOS', based: 'independent · nix', verdict: 'Заслуживает внимания', description: 'Воспроизводимость и откат конфигов до сих пор никого не убили, а порог входа никого не пускает.' },
        { name: 'Gentoo', based: 'independent · portage', verdict: 'Заслуживает внимания', description: 'Сборка под себя и USE-флаги дают понимание системы, которого нет нигде больше.' },
        { name: 'Arch Linux', based: 'independent · pacman', verdict: 'Заслуживает внимания', description: 'За мемом «Arch сложный» прячется самый прозрачный и понятный дистрибутив.' },
        { name: 'Debian', based: 'independent · apt', verdict: 'Заслуживает внимания', description: 'Скучный в хорошем смысле: предсказуемый, стабильный, живёт годами без сюрпризов.' },
      ],
    },
    {
      id: 'overrated',
      items: [
        { name: 'Ubuntu', based: 'Debian-based · apt + snap', verdict: 'Хайп', description: '«Новичковый дистрибутив №1» по инерции, хотя основное преимущество давно растворилось.' },
      ],
    },
  ];

  return (
    <div className={pageShell}>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <button type="button" onClick={onBackHome} className={secondaryButton}>
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{translations[lang].footer.backToHome}</span>
        </button>
        <a href="https://github.com/ayonelnx/ayonelnx.github.io/blob/main/distros.html" target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5 rounded-xl border border-white/[0.12] bg-white/[0.04] px-3.5 py-2 font-mono-tech text-xs text-white transition-colors hover:border-white/30 hover:bg-white/[0.08]">
          <span>{labels.sourceLabel}</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>

      <div className="mb-8">
        <div className={eyebrow}><FolderOpen className="h-3.5 w-3.5" /><span>/distros</span></div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">{translations[lang].nav.distros}</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#888888]">{labels.subtitle}</p>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {groups.map((group, index) => (
          <a key={group.id} href={`#${group.id}`} className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 font-mono-tech text-[11px] text-white/65 transition-colors hover:border-white/25 hover:text-white">
            {labels.groups[index].title}
          </a>
        ))}
      </div>

      <div className="space-y-9">
        {groups.map((group, index) => {
          const { Icon } = labels.groups[index];
          return (
            <section key={group.id} id={group.id} className="scroll-mt-24">
              <div className="mb-3.5 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-white/80"><Icon className="h-4 w-4" /></span>
                <div>
                  <h2 className="text-base font-semibold text-white">{labels.groups[index].title}</h2>
                  <p className="mt-0.5 text-xs text-[#777777]">{labels.groups[index].note}</p>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {group.items.map((distro, itemIndex) => (
                  <SpotlightCard key={`${distro.name}-${itemIndex}`} delay={itemIndex * 0.04} className="p-5">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="text-base font-semibold tracking-tight text-white">{distro.name}</h3>
                        <p className="mt-1 font-mono-tech text-[10px] text-[#777777]">{distro.based}</p>
                      </div>
                      <span className="rounded-full border border-white/[0.1] bg-white/[0.04] px-2.5 py-1 font-mono-tech text-[10px] text-white/70">{distro.verdict}</span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#888888]">{distro.description}</p>
                  </SpotlightCard>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {/* Subjective-rating disclaimer, carried over from the current distros.html */}
      <p className="mt-8 rounded-xl border border-white/[0.08] bg-white/[0.025] px-4 py-3.5 text-xs leading-relaxed text-[#888888]">
        {labels.notice}
      </p>

      <SpotlightCard className="mt-6 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0 flex-1">
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#888888]">Ayone / Project</p>
            <h2 className="mt-1 text-lg font-semibold text-white">{labels.ayosTitle}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#888888]">{labels.ayosText}</p>
          </div>
          <a href="/ayos/" className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-3.5 py-2.5 text-xs font-medium text-white transition-colors hover:border-white/30 hover:bg-white/[0.09]">
            {labels.openAyos}<ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </SpotlightCard>
      <p className="mt-4 text-center font-mono-tech text-[10px] text-[#555555]">{labels.subjective}</p>
    </div>
  );
};

const LoadMessage: React.FC<{ loading: boolean; error: string | null; onRetry: () => void; empty?: boolean }> = ({ loading, error, onRetry, empty }) => {
  if (loading) return <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] px-4 py-8 text-center font-mono-tech text-xs text-[#777777]">Загружаю содержимое…</div>;
  if (error) return (
    <div className="rounded-xl border border-white/[0.08] bg-white/[0.025] px-4 py-6 text-center">
      <p className="text-sm text-[#999999]">{error}</p>
      <button type="button" onClick={onRetry} className="mt-3 inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-white/80 hover:border-white/25"><RefreshCw className="h-3 w-3" />Повторить</button>
    </div>
  );
  if (empty) return <div className="rounded-xl border border-dashed border-white/[0.1] px-4 py-8 text-center text-sm text-[#666666]">Пока здесь нет опубликованных материалов.</div>;
  return null;
};

const BlogPage: React.FC<{ lang: Lang; onBackHome: () => void }> = ({ lang, onBackHome }) => {
  const t = translations[lang];
  const [index, setIndex] = useState<ContentIndex | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<BlogPostIndexItem | null>(null);
  const [article, setArticle] = useState('');
  const [articleLoading, setArticleLoading] = useState(false);
  const [articleError, setArticleError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let alive = true;
    loadContentIndex()
      .then((result) => { if (alive) setIndex(result); })
      .catch(() => { if (alive) setError('Не удалось получить список статей. Проверь подключение и попробуй ещё раз.'); })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, [reloadKey]);

  const reload = () => {
    setLoading(true);
    setError(null);
    setReloadKey((value) => value + 1);
  };

  const posts = useMemo(() => {
    const source = index?.blog ?? [];
    const needle = query.trim().toLowerCase();
    return source.filter((post) => !needle || `${post.title} ${post.summary} ${post.category ?? ''}`.toLowerCase().includes(needle));
  }, [index, query]);

  const openPost = async (post: BlogPostIndexItem) => {
    setSelected(post);
    setArticle('');
    setArticleError(null);
    setArticleLoading(true);
    try {
      setArticle(await loadTextFile(post.path));
    } catch {
      setArticleError('Не удалось загрузить статью. Открой Markdown-файл напрямую или повтори попытку.');
    } finally {
      setArticleLoading(false);
    }
  };

  return (
    <div className={pageShell}>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <button type="button" onClick={selected ? () => setSelected(null) : onBackHome} className={secondaryButton}><ArrowLeft className="h-3.5 w-3.5" /><span>{selected ? 'К списку статей' : t.footer.backToHome}</span></button>
        <a href="https://github.com/ayonelnx/ayonelnx.github.io/tree/main/blog/posts" target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5 rounded-xl border border-white/[0.12] bg-white/[0.04] px-3.5 py-2 font-mono-tech text-xs text-white transition-colors hover:border-white/30 hover:bg-white/[0.08]">
          <span>blog/posts · GitHub</span><ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>

      {selected ? (
        <>
          <div className="mb-6">
            <div className={eyebrow}><BookOpen className="h-3.5 w-3.5" /><span>{selected.path}</span></div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">{selected.title}</h1>
            <p className="mt-2 text-sm text-[#777777]">Markdown · {formatFileSize(selected.size)}</p>
          </div>
          <SpotlightCard className="p-5 sm:p-7">
            {articleLoading && <div className="py-8 text-center font-mono-tech text-xs text-[#777777]">Открываю статью…</div>}
            {articleError && <div className="py-8 text-center text-sm text-[#999999]">{articleError}<button onClick={() => openPost(selected)} className="ml-2 underline underline-offset-4">Повторить</button></div>}
            {!articleLoading && !articleError && <MarkdownContent content={article} />}
          </SpotlightCard>
          <div className="mt-4 flex justify-end"><a href={getRawContentUrl(selected.path)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs text-[#888888] hover:text-white">Открыть исходный Markdown<ArrowUpRight className="h-3 w-3" /></a></div>
        </>
      ) : (
        <>
          <div className="mb-8">
            <div className={eyebrow}><BookOpen className="h-3.5 w-3.5" /><span>/blog · Markdown</span></div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">{t.nav.blog}</h1>
            <p className="mt-2 text-sm text-[#888888]">{t.subpages.blogSubtitle}</p>
          </div>
          <label className="relative mb-4 block">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#666666]" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Поиск по статьям…" className="w-full rounded-xl border border-white/[0.08] bg-[#0d0d0d] py-3 pl-10 pr-4 text-sm text-white outline-none placeholder:text-[#5d5d5d] focus:border-white/25" />
          </label>
          <LoadMessage loading={loading} error={error} onRetry={reload} empty={!loading && !error && posts.length === 0} />
          {!loading && !error && posts.length > 0 && <div className="space-y-3.5">
            {posts.map((post, idx) => (
              <SpotlightCard key={post.path} delay={idx * 0.04} className="p-5">
                <button type="button" onClick={() => void openPost(post)} className="block w-full cursor-pointer text-left">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[11px] text-[#777777]">
                    <span>{post.category ?? 'Markdown'}</span><span>{formatFileSize(post.size)}</span>
                  </div>
                  <div className="mt-2.5 flex items-start justify-between gap-4">
                    <div><h2 className="text-base font-semibold text-white">{post.title}</h2><p className="mt-1.5 text-sm leading-relaxed text-[#888888]">{post.summary}</p></div>
                    <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#888888] transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5 group-hover:text-white" />
                  </div>
                </button>
              </SpotlightCard>
            ))}
          </div>}
        </>
      )}
    </div>
  );
};

const FilesPage: React.FC<{ lang: Lang; onBackHome: () => void }> = ({ lang, onBackHome }) => {
  const t = translations[lang];
  const [index, setIndex] = useState<ContentIndex | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [preview, setPreview] = useState<FileIndexItem | null>(null);
  const [previewText, setPreviewText] = useState('');
  const [previewLoading, setPreviewLoading] = useState(false);
  const [previewError, setPreviewError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let alive = true;
    loadContentIndex()
      .then((result) => { if (alive) setIndex(result); })
      .catch(() => { if (alive) setError('Не удалось получить список файлов. Проверь подключение и попробуй ещё раз.'); })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, [reloadKey]);

  const reload = () => {
    setLoading(true);
    setError(null);
    setReloadKey((value) => value + 1);
  };

  const files = useMemo(() => {
    const source = index?.files ?? [];
    const needle = query.trim().toLowerCase();
    return source.filter((file) => !needle || `${file.name} ${file.path} ${file.description ?? ''}`.toLowerCase().includes(needle));
  }, [index, query]);

  const openPreview = async (file: FileIndexItem) => {
    setPreview(file);
    setPreviewText('');
    setPreviewError(null);
    setPreviewLoading(true);
    try { setPreviewText(await loadTextFile(file.path)); }
    catch { setPreviewError('Предпросмотр недоступен. Файл всё ещё можно открыть напрямую.'); }
    finally { setPreviewLoading(false); }
  };

  return (
    <div className={pageShell}>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <button type="button" onClick={onBackHome} className={secondaryButton}><ArrowLeft className="h-3.5 w-3.5" /><span>{t.footer.backToHome}</span></button>
        <a href="https://github.com/ayonelnx/ayonelnx.github.io/tree/main/files" target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5 rounded-xl border border-white/[0.12] bg-white/[0.04] px-3.5 py-2 font-mono-tech text-xs text-white transition-colors hover:border-white/30 hover:bg-white/[0.08]">
          <span>files · GitHub</span><ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>

      <div className="mb-8">
        <div className={eyebrow}><FolderOpen className="h-3.5 w-3.5" /><span>Index of /files</span></div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">{t.nav.files}</h1>
        <p className="mt-2 text-sm text-[#888888]">{t.subpages.filesSubtitle}</p>
      </div>

      <label className="relative mb-4 block">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#666666]" />
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Поиск файлов…" className="w-full rounded-xl border border-white/[0.08] bg-[#0d0d0d] py-3 pl-10 pr-4 text-sm text-white outline-none placeholder:text-[#5d5d5d] focus:border-white/25" />
      </label>

      <LoadMessage loading={loading} error={error} onRetry={reload} empty={!loading && !error && files.length === 0} />
      {!loading && !error && files.length > 0 && <div className="space-y-3">
        {files.map((file, idx) => {
          const Icon = file.kind === 'image' ? ImageIcon : file.kind === 'text' ? FileCode2 : FileText;
          return (
            <SpotlightCard key={file.path} delay={idx * 0.035} className="p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-white/70"><Icon className="h-4 w-4" /></span>
                  <div className="min-w-0"><div className="truncate font-mono-tech text-sm text-white">{file.name}</div><div className="mt-1 truncate font-mono-tech text-[10px] text-[#666666]">{file.path} · {formatFileSize(file.size)}</div></div>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  {file.kind === 'text' && <button type="button" onClick={() => void openPreview(file)} className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.04] px-2.5 py-1.5 text-[11px] text-[#aaaaaa] transition-colors hover:border-white/25 hover:text-white"><Eye className="h-3 w-3" />Просмотр</button>}
                  <a href={getRawContentUrl(file.path)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.04] px-2.5 py-1.5 text-[11px] text-[#aaaaaa] transition-colors hover:border-white/25 hover:text-white"><Download className="h-3 w-3" />Открыть</a>
                </div>
              </div>
              {file.description && <p className="mt-3 pl-12 text-xs leading-relaxed text-[#777777]">{file.description}</p>}
            </SpotlightCard>
          );
        })}
      </div>}

      {preview && <div role="dialog" aria-modal="true" aria-label={`Preview ${preview.name}`} className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setPreview(null); }}>
        <div className="flex max-h-[85vh] w-full max-w-[850px] flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0b0b0b] shadow-2xl">
          <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] px-4 py-3"><div className="min-w-0"><p className="truncate font-mono-tech text-xs text-white">{preview.name}</p><p className="mt-1 font-mono-tech text-[10px] text-[#666666]">{preview.path}</p></div><button type="button" onClick={() => setPreview(null)} aria-label="Закрыть" className="rounded-lg p-2 text-[#777777] hover:bg-white/[0.06] hover:text-white"><X className="h-4 w-4" /></button></div>
          <div className="overflow-auto p-4">{previewLoading ? <p className="py-8 text-center font-mono-tech text-xs text-[#777777]">Загружаю файл…</p> : previewError ? <p className="py-8 text-center text-sm text-[#999999]">{previewError}</p> : <pre className="whitespace-pre-wrap break-words font-mono-tech text-xs leading-relaxed text-white/80">{previewText}</pre>}</div>
          <div className="flex justify-end border-t border-white/[0.08] px-4 py-3"><a href={getRawContentUrl(preview.path)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-white/80 hover:border-white/25">Открыть оригинал<ArrowUpRight className="h-3 w-3" /></a></div>
        </div>
      </div>}
    </div>
  );
};

export const SubPages: React.FC<SubPagesProps> = ({ tab, lang, onBackHome }) => {
  if (tab === 'blog') return <BlogPage lang={lang} onBackHome={onBackHome} />;
  if (tab === 'distros') return <DistroPage lang={lang} onBackHome={onBackHome} />;
  return <FilesPage lang={lang} onBackHome={onBackHome} />;
};
