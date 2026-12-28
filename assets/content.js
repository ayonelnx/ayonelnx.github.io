(() => {
  const RAW = 'https://raw.githubusercontent.com/ayonelnx/ayonelnx.github.io/main';
  const CACHE_PREFIX = 'ayone-static-v1:';
  const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const formatSize = (n) => n < 1024 ? `${n} B` : n < 1048576 ? `${(n/1024).toFixed(1)} KB` : `${(n/1048576).toFixed(1)} MB`;
  async function fetchText(path) {
    const clean = path.replace(/^\/+/, '');
    try {
      const local = await fetch(`/${clean}`, { cache: 'force-cache' });
      if (local.ok) return await local.text();
    } catch (_) {}
    try {
      const remote = await fetch(`${RAW}/${clean}`, { cache: 'force-cache' });
      if (remote.ok) {
        const value = await remote.text();
        try { localStorage.setItem(CACHE_PREFIX + clean, JSON.stringify({ at: Date.now(), value })); } catch (_) {}
        return value;
      }
    } catch (_) {}
    try {
      const cached = JSON.parse(localStorage.getItem(CACHE_PREFIX + clean) || 'null');
      if (cached && typeof cached.value === 'string') return cached.value;
    } catch (_) {}
    throw new Error(`Cannot load ${clean}`);
  }
  async function loadIndex() {
    try { return JSON.parse(await fetchText('content-index.json')); }
    catch (_) { return { blog: [], files: [] }; }
  }
  function inlineMarkdown(text) {
    let s = escapeHtml(text);
    s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/[^\s)]*)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
    return s;
  }
  function renderMarkdown(markdown) {
    const lines = markdown.replace(/\r/g, '').split('\n');
    const out = []; let i = 0;
    while (i < lines.length) {
      const line = lines[i];
      if (!line.trim()) { i++; continue; }
      if (line.startsWith('```')) {
        const lang = line.slice(3).trim(); const code = []; i++;
        while (i < lines.length && !lines[i].startsWith('```')) code.push(lines[i++]);
        i++; out.push(`<pre>${lang ? `<span class="post-meta">${escapeHtml(lang)}</span>\n` : ''}<code>${escapeHtml(code.join('\n'))}</code></pre>`); continue;
      }
      const image = line.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
      if (image) { out.push(`<p><img src="${escapeHtml(image[2])}" alt="${escapeHtml(image[1])}" loading="lazy"></p>`); i++; continue; }
      const heading = line.match(/^(#{1,4})\s+(.+)$/);
      if (heading) { const level = Math.min(heading[1].length, 4); out.push(`<h${level}>${inlineMarkdown(heading[2])}</h${level}>`); i++; continue; }
      if (/^\s*[-*+]\s+/.test(line)) {
        const items=[]; while(i<lines.length && /^\s*[-*+]\s+/.test(lines[i])) items.push(`<li>${inlineMarkdown(lines[i++].replace(/^\s*[-*+]\s+/,''))}</li>`);
        out.push(`<ul>${items.join('')}</ul>`); continue;
      }
      if (/^\s*\d+[.)]\s+/.test(line)) {
        const items=[]; while(i<lines.length && /^\s*\d+[.)]\s+/.test(lines[i])) items.push(`<li>${inlineMarkdown(lines[i++].replace(/^\s*\d+[.)]\s+/,''))}</li>`);
        out.push(`<ol>${items.join('')}</ol>`); continue;
      }
      if (line.startsWith('>')) { const quote=[]; while(i<lines.length && lines[i].startsWith('>')) quote.push(inlineMarkdown(lines[i++].replace(/^>\s?/,''))); out.push(`<blockquote>${quote.join('<br>')}</blockquote>`); continue; }
      const para=[line]; i++;
      while(i<lines.length && lines[i].trim() && !/^(#{1,4}\s|```|\s*[-*+]\s+|\s*\d+[.)]\s+|>)/.test(lines[i])) para.push(lines[i++]);
      out.push(`<p>${inlineMarkdown(para.join(' '))}</p>`);
    }
    return out.join('\n');
  }
  const blogRoot = document.querySelector('[data-blog-root]');
  if (blogRoot) initBlog(blogRoot);
  const filesRoot = document.querySelector('[data-files-root]');
  if (filesRoot) initFiles(filesRoot);

  async function initBlog(root) {
    const list = root.querySelector('[data-post-list]');
    const article = root.querySelector('[data-post-article]');
    const search = root.querySelector('[data-post-search]');
    const index = await loadIndex();
    const posts = Array.isArray(index.blog) ? index.blog : [];
    function draw(query='') {
      const q = query.trim().toLowerCase();
      const matching = posts.filter(p => `${p.title} ${p.summary} ${p.category||''}`.toLowerCase().includes(q));
      list.innerHTML = matching.length ? matching.map(p => `<article class="post-card"><div class="post-meta">${escapeHtml(p.category||'Markdown')} · ${formatSize(p.size||0)}</div><h2>${escapeHtml(p.title)}</h2><p>${escapeHtml(p.summary||'')}</p><button class="button" data-read="${escapeHtml(p.path)}" style="margin-top:14px">Читать статью ↗</button></article>`).join('') : '<div class="empty">Ничего не найдено.</div>';
      list.querySelectorAll('[data-read]').forEach(btn => btn.addEventListener('click', () => openPost(btn.dataset.read)));
    }
    async function openPost(path) {
      list.classList.add('hidden'); search?.classList.add('hidden'); article.classList.remove('hidden');
      article.innerHTML = '<div class="loading">Загружаю Markdown…</div>';
      try {
        const source = await fetchText(path);
        article.innerHTML = `<div class="post-meta">${escapeHtml(path)}</div><div style="margin:14px 0 22px;display:flex;gap:8px;flex-wrap:wrap"><button class="tiny-button" data-back>← К списку</button><a class="tiny-button" href="/${escapeHtml(path)}" target="_blank">Открыть исходник</a></div><div class="article">${renderMarkdown(source)}</div>`;
        article.querySelector('[data-back]').addEventListener('click', () => { article.classList.add('hidden'); list.classList.remove('hidden'); search?.classList.remove('hidden'); });
        history.replaceState({}, '', `?post=${encodeURIComponent(path.split('/').pop().replace(/\.md$/,''))}`);
      } catch (_) { article.innerHTML = `<div class="empty">Не получилось загрузить статью. <a href="/${escapeHtml(path)}">Открыть Markdown напрямую.</a></div>`; }
    }
    search?.addEventListener('input', () => draw(search.value));
    const queryPost = new URLSearchParams(location.search).get('post');
    draw();
    if (queryPost) { const target = posts.find(p => p.path.endsWith(`/${queryPost}.md`)); if (target) openPost(target.path); }
    if (!posts.length) list.innerHTML = '<div class="empty">В папке blog пока нет Markdown-публикаций.</div>';
  }

  async function initFiles(root) {
    const list = root.querySelector('[data-file-list]');
    const search = root.querySelector('[data-file-search]');
    const preview = root.querySelector('[data-file-preview]');
    const index = await loadIndex();
    const files = Array.isArray(index.files) ? index.files : [];
    const icon = (kind) => kind === 'image' ? 'IMG' : kind === 'text' ? 'TXT' : 'BIN';
    function draw(query='') {
      const q=query.trim().toLowerCase();
      const items=files.filter(f=>`${f.name} ${f.path} ${f.extension}`.toLowerCase().includes(q));
      list.innerHTML=items.length?items.map(f=>`<div class="file-row"><div class="file-symbol">${icon(f.kind)}</div><div class="file-info"><strong>${escapeHtml(f.name)}</strong><small>${escapeHtml(f.path)} · ${formatSize(f.size||0)}</small></div><div class="file-actions">${f.kind==='text'?`<button class="tiny-button" data-preview="${escapeHtml(f.path)}">Просмотр</button>`:''}<a class="tiny-button" href="/${escapeHtml(f.path)}" download>Скачать ↓</a></div></div>`).join(''):'<div class="empty">Нет файлов по этому запросу.</div>';
      list.querySelectorAll('[data-preview]').forEach(btn=>btn.addEventListener('click',()=>openPreview(btn.dataset.preview)));
    }
    async function openPreview(path) {
      preview.classList.add('open'); preview.querySelector('[data-preview-title]').textContent=path; preview.querySelector('[data-preview-content]').textContent='Загружаю…';
      try { preview.querySelector('[data-preview-content]').textContent=await fetchText(path); }
      catch (_) { preview.querySelector('[data-preview-content]').textContent='Не удалось открыть файл.'; }
    }
    preview?.querySelector('[data-preview-close]')?.addEventListener('click',()=>preview.classList.remove('open'));
    preview?.addEventListener('click',e=>{if(e.target===preview)preview.classList.remove('open')});
    search?.addEventListener('input',()=>draw(search.value));
    draw();
  }
})();
