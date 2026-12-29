export type Lang = 'ru' | 'en' | 'by';

export type NavTab = 'home' | 'blog' | 'distros' | 'files';

export interface TranslationContent {
  nav: {
    home: string;
    blog: string;
    distros: string;
    files: string;
    terminalTooltip: string;
  };
  hero: {
    birthdayBadge: string;
    weatherSnow: string;
    weatherRain: string;
    bdayModeLabel: string;
  };
  bento: {
    aboutTitle: string;
    aboutText: string;
    aboutShellHint: string;
    devicesTitle: string;
    devices: {
      laptopName: string;
      laptopDesc: string;
      phoneName: string;
      phoneDesc: string;
      osName: string;
      osDesc: string;
      locName: string;
      locDesc: string;
    };
  };
  activities: {
    title: string;
    items: {
      linux: string;
      content: string;
      design: string;
      vibecoding: string;
      music: string;
      editing: string;
    };
    notes: {
      linux: string;
      content: string;
      design: string;
      vibecoding: string;
      music: string;
      editing: string;
    };
  };
  projects: {
    title: string;
    visitLabel: string;
    items: {
      ayos: {
        name: string;
        tag: string;
        desc: string;
      };
      files: {
        name: string;
        tag: string;
        desc: string;
      };
      blog: {
        name: string;
        tag: string;
        desc: string;
      };
    };
  };
  socials: {
    title: string;
    items: {
      youtube: {
        name: string;
        handle: string;
        desc: string;
      };
      telegram: {
        name: string;
        handle: string;
        desc: string;
      };
      tiktok: {
        name: string;
        handle: string;
        desc: string;
      };
      matrix: {
        name: string;
        handle: string;
        desc: string;
      };
    };
  };
  footer: {
    backToHome: string;
  };
  subpages: {
    openExternal: string;
    blogSubtitle: string;
    distrosSubtitle: string;
    filesSubtitle: string;
    copyCmd: string;
    copied: string;
  };
}

export const translations: Record<Lang, TranslationContent> = {
  ru: {
    nav: {
      home: 'Главная',
      blog: 'Блог',
      distros: 'Дистрибутивы',
      files: 'Файлы',
      terminalTooltip: 'Открыть терминал (Ctrl+K)',
    },
    hero: {
      birthdayBadge: '🎉 Сегодня мой день рождения! С ДР меня!',
      weatherSnow: 'Снег',
      weatherRain: 'Дождь',
      bdayModeLabel: 'Праздничный режим',
    },
    bento: {
      aboutTitle: 'Обо мне',
      aboutText:
        'Молодой чувак, который явно шарит в Linux. Снимаю контент по Linux и технике на одном канале, а на другом — жизнедеятельность, эксперименты и ffmpeg. Окончил музыкальную школу, раньше плотно занимался музыкой, сейчас — по настроению. Кастомизация оконных менеджеров (WM) проходит легко благодаря Noctalia.',
      aboutShellHint: 'запустить fastfetch',
      devicesTitle: 'Девайсы',
      devices: {
        laptopName: 'Lenovo IdeaPad Gaming 3 (82K2)',
        laptopDesc: 'Основная рабочая станция — греет руки зимой и бодро собирает пакеты',
        phoneName: 'iPhone 13, (Jailbreak) iPhone 7',
        phoneDesc: 'Карманная камера для лайвов и единственный островок без ядра Linux',
        osName: 'NixOS (WM + Noctalia)',
        osDesc: 'Декларативный дзен NixOS и тайлинг-окружение без лишнего шума',
        locName: 'UTC+3 · Минск, Беларусь',
        locDesc: 'Локальное время, ночные конфиги и стабильный пинг',
      },
    },
    activities: {
      title: 'Чем занимаюсь',
      items: {
        linux: 'Linux',
        content: 'Контент',
        design: 'Дизайн',
        vibecoding: 'Vibecoding',
        music: 'Музыка',
        editing: 'Монтаж',
      },
      notes: {
        linux: 'NixOS, сборка собственного AyOS и кастом оконных менеджеров с Noctalia',
        content: 'Ролики про Linux и железо на основном канале + эксперименты и лайв на втором',
        design: 'Строгий монохром, минималистичные UI, превью и оформление окружений',
        vibecoding: 'Инди-утилиты, bash/python-скрипты, веб-визитки и автоматизация под себя',
        music: 'Выпускник музыкалки — пишу и наигрываю под настроение, когда просит душа',
        editing: 'Динамичная склейка, звук и магия ключей ffmpeg без тяжёлых комбайнов',
      },
    },
    projects: {
      title: 'Проекты',
      visitLabel: 'Открыть',
      items: {
        ayos: {
          name: 'AyOS',
          tag: 'ISO / GitHub',
          desc: 'Минималистичный дистрибутив Linux, похожий на EndeavourOS, но без лишнего мусора.',
        },
        files: {
          name: 'Файлы',
          tag: 'ayone.is-a.dev/files',
          desc: 'Файлопомойка со скриптами, конфигами и обоями.',
        },
        blog: {
          name: 'Блог',
          tag: 'ayone.is-a.dev/blog',
          desc: 'Минималистичный блог в духе Pingvinus.',
        },
      },
    },
    socials: {
      title: 'Соцсети',
      items: {
        youtube: {
          name: 'YouTube',
          handle: '@ayonelinux',
          desc: 'контент по Linux и технике',
        },
        telegram: {
          name: 'Telegram',
          handle: '@ayonelinux',
          desc: 'основной канал и мысли',
        },
        tiktok: {
          name: 'TikTok',
          handle: '@ayonelinux',
          desc: 'короткие видео и эксперименты',
        },
        matrix: {
          name: 'Matrix',
          handle: '#ayonelinux:mozilla.org',
          desc: 'комьюнити',
        },
      },
    },
    footer: {
      backToHome: 'На главную',
    },
    subpages: {
      openExternal: 'Перейти на оригинал',
      blogSubtitle: 'Заметки без воды про дистрибутивы, WM, железо и консольные трюки.',
      distrosSubtitle: 'Мои субъективные впечатления и оценки Linux-дистрибутивов. Не претендую на объективный рейтинг.',
      filesSubtitle: 'Индекс конфигов, скриптов автоматизации, пресетов ffmpeg и монохромных обоев.',
      copyCmd: 'Копировать',
      copied: 'Скопировано',
    },
  },
  en: {
    nav: {
      home: 'Home',
      blog: 'Blog',
      distros: 'Distros',
      files: 'Files',
      terminalTooltip: 'Open terminal (Ctrl+K)',
    },
    hero: {
      birthdayBadge: '🎉 Today is my birthday! Happy birthday to me!',
      weatherSnow: 'Snow',
      weatherRain: 'Rain',
      bdayModeLabel: 'Birthday mode',
    },
    bento: {
      aboutTitle: 'About me',
      aboutText:
        'A young guy who clearly knows his way around Linux. Making Linux and tech videos on one channel, while the second one is for life updates, experiments, and ffmpeg wizardry. Graduated from music school — used to do music full-on, now whenever the mood hits. Window manager (WM) customization is effortless thanks to Noctalia.',
      aboutShellHint: 'run fastfetch',
      devicesTitle: 'Devices',
      devices: {
        laptopName: 'Lenovo IdeaPad Gaming 3 (82K2)',
        laptopDesc: 'Main workstation — keeps hands warm in winter and compiles fast',
        phoneName: 'iPhone 13, (Jailbreak) iPhone 7',
        phoneDesc: 'Pocket camera for IRL clips and the lone non-Linux island on my desk',
        osName: 'NixOS (WM + Noctalia)',
        osDesc: 'Reproducible declarative setup with a tiling WM and no extra noise',
        locName: 'UTC+3 · Minsk, Belarus',
        locDesc: 'Local timezone, late-night dotfile edits, steady ping',
      },
    },
    activities: {
      title: 'What I do',
      items: {
        linux: 'Linux',
        content: 'Content',
        design: 'Design',
        vibecoding: 'Vibecoding',
        music: 'Music',
        editing: 'Editing',
      },
      notes: {
        linux: 'NixOS, building AyOS ISO, and ricing tiling WMs with Noctalia',
        content: 'Linux & hardware deep-dives on main + raw experiments on the second channel',
        design: 'Strict monochrome systems, clean indie layouts, thumbnails & desktop shells',
        vibecoding: 'Indie web tools, shell scripts, config generators, and workflow hacks',
        music: 'Music school graduate — composing and playing whenever inspiration strikes',
        editing: 'Crisp pacing, sound design, and pure CLI ffmpeg pipelines',
      },
    },
    projects: {
      title: 'Projects',
      visitLabel: 'Open',
      items: {
        ayos: {
          name: 'AyOS',
          tag: 'ISO / GitHub',
          desc: 'Minimalist Linux distribution similar to EndeavourOS, stripped of all unnecessary bloat.',
        },
        files: {
          name: 'Files',
          tag: 'ayone.is-a.dev/files',
          desc: 'Personal file stash packed with scripts, dotfiles, and monochrome wallpapers.',
        },
        blog: {
          name: 'Blog',
          tag: 'ayone.is-a.dev/blog',
          desc: 'Minimalist Linux & tech blog inspired by Pingvinus.',
        },
      },
    },
    socials: {
      title: 'Socials',
      items: {
        youtube: {
          name: 'YouTube',
          handle: '@ayonelinux',
          desc: 'Linux & tech content',
        },
        telegram: {
          name: 'Telegram',
          handle: '@ayonelinux',
          desc: 'main channel & thoughts',
        },
        tiktok: {
          name: 'TikTok',
          handle: '@ayonelinux',
          desc: 'short videos & experiments',
        },
        matrix: {
          name: 'Matrix',
          handle: '#ayonelinux:mozilla.org',
          desc: 'community',
        },
      },
    },
    footer: {
      backToHome: 'Back home',
    },
    subpages: {
      openExternal: 'Open live site',
      blogSubtitle: 'Concise notes on distros, tiling WMs, hardware, and CLI tricks.',
      distrosSubtitle: 'My personal impressions of Linux distributions. A subjective overview, not an objective benchmark.',
      filesSubtitle: 'Directory listing of dotfiles, shell scripts, ffmpeg presets, and wallpapers.',
      copyCmd: 'Copy',
      copied: 'Copied',
    },
  },
  by: {
    nav: {
      home: 'Галоўная',
      blog: 'Блог',
      distros: 'Дыстрыбутывы',
      files: 'Файлы',
      terminalTooltip: 'Адкрыць тэрмінал (Ctrl+K)',
    },
    hero: {
      birthdayBadge: '🎉 Сёння мой дзень нараджэння! З ДН мяне!',
      weatherSnow: 'Снег',
      weatherRain: 'Дождж',
      bdayModeLabel: 'Святочны рэжым',
    },
    bento: {
      aboutTitle: 'Пра мяне',
      aboutText:
        'Малады чувак, які відавочна шарыць у Linux. Здымаю кантэнт па Linux і тэхніцы на адным канале, а на другім — жыццядзейнасць, эксперыменты і ffmpeg. Скончыў музычную школу, раней шчыльна займаўся музыкай, цяпер — па настроі. Кастамізацыя аконных менеджараў (WM) праходзіць лёгка дзякуючы Noctalia.',
      aboutShellHint: 'запусціць fastfetch',
      devicesTitle: 'Дэвайсы',
      devices: {
        laptopName: 'Lenovo IdeaPad Gaming 3 (82K2)',
        laptopDesc: 'Асноўная працоўная станцыя — грэе рукі ўзімку і шпарка збірае пакеты',
        phoneName: 'iPhone 13, (Jailbreak) iPhone 7',
        phoneDesc: 'Кішэнная камера для лайваў і адзіны астравок без ядра Linux',
        osName: 'NixOS (WM + Noctalia)',
        osDesc: 'Дэкларатыўная зборка NixOS і тайлінг-асяроддзе без лішняга шуму',
        locName: 'UTC+3 · Мінск, Беларусь',
        locDesc: 'Мясцовы час, начныя канфігі і стабільны пінг',
      },
    },
    activities: {
      title: 'Чым займаюся',
      items: {
        linux: 'Linux',
        content: 'Кантэнт',
        design: 'Дызайн',
        vibecoding: 'Vibecoding',
        music: 'Музыка',
        editing: 'Мантаж',
      },
      notes: {
        linux: 'NixOS, зборка ўласнага AyOS і кастам аконных менеджараў з Noctalia',
        content: 'Відэа пра Linux і жалеза на асноўным канале + эксперыменты на другім',
        design: 'Строгі манахром, мінімалістычныя інтэрфейсы, прэв’ю і афармленне асяроддзяў',
        vibecoding: 'Інды-ўтыліты, скрыпты, вэб-візітоўкі і аўтаматызацыя пад сябе',
        music: 'Выпускнік музычнай школы — граю і пішу па настроі',
        editing: 'Дынамічны мантаж, гук і чыстая магія ключоў ffmpeg',
      },
    },
    projects: {
      title: 'Праекты',
      visitLabel: 'Адкрыць',
      items: {
        ayos: {
          name: 'AyOS',
          tag: 'ISO / GitHub',
          desc: 'Мінімалістычны дыстрыбутыў Linux, падобны да EndeavourOS, але без лішняга смецця.',
        },
        files: {
          name: 'Файлы',
          tag: 'ayone.is-a.dev/files',
          desc: 'Файлапамойка са скрыптамі, канфігамі і шпалерамі.',
        },
        blog: {
          name: 'Блог',
          tag: 'ayone.is-a.dev/blog',
          desc: 'Мінімалістычны блог у духу Pingvinus.',
        },
      },
    },
    socials: {
      title: 'Сацсеткі',
      items: {
        youtube: {
          name: 'YouTube',
          handle: '@ayonelinux',
          desc: 'кантэнт па Linux і тэхніцы',
        },
        telegram: {
          name: 'Telegram',
          handle: '@ayonelinux',
          desc: 'асноўны канал і думкі',
        },
        tiktok: {
          name: 'TikTok',
          handle: '@ayonelinux',
          desc: 'кароткія відэа і эксперыменты',
        },
        matrix: {
          name: 'Matrix',
          handle: '#ayonelinux:mozilla.org',
          desc: 'кам’юніці',
        },
      },
    },
    footer: {
      backToHome: 'На галоўную',
    },
    subpages: {
      openExternal: 'Перайсці на арыгінал',
      blogSubtitle: 'Нататкі без вады пра дыстрыбутывы, WM, жалеза і кансольныя трукі.',
      distrosSubtitle: 'Чыстая база Arch са зручным усталёўшчыкам і нулём лішняга смецця.',
      filesSubtitle: 'Індэкс канфігаў, скрыптоў, прэсетаў ffmpeg і манахромных шпалер.',
      copyCmd: 'Капіяваць',
      copied: 'Скапіявана',
    },
  },
};
