export type Lang = "fa" | "en";

const BASE_PATH = "/borhan-portfolio";

export interface NavItem {
  label: string;
  href: string;
}

export interface FocusArea {
  id: string;
  term: string;
  detail: string;
  previewImage: string;
  previewAlt: string;
  previewCaption: string;
  previewHost: string;
  isLtr?: boolean;
}

export type ProjectCategory = "all" | "frontend" | "automation";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "all">;
  description: string;
  tags: string[];
  bannerImage: string;
  bannerAlt: string;
  demoUrl?: string;
  demoLabel?: string;
  statusLabel?: string;
  layout: "spread-right" | "spread-left";
}

export interface SkillGroup {
  id: string;
  title: string;
  summary: string;
  items: {
    name: string;
    note: string;
  }[];
}

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
}

export interface PortfolioContent {
  siteMeta: {
    brand: string;
    title: string;
    description: string;
  };
  ui: {
    skipLink: string;
    navAriaLabel: string;
    mobileNavAriaLabel: string;
    menuOpenLabel: string;
    menuCloseLabel: string;
    filterAriaLabel: string;
    techAriaLabel: string;
    themeLightLabel: string;
    themeDarkLabel: string;
    themeLightTitle: string;
    themeDarkTitle: string;
    langGroupLabel: string;
    scrollTopLabel: string;
  };
  navItems: NavItem[];
  heroData: {
    name: string;
    avatarImage: string;
    avatarAlt: string;
    role: string;
    summary: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    focusHeading: string;
    focusAreas: FocusArea[];
  };
  projectsSection: {
    heading: string;
    intro: string;
    filters: { id: ProjectCategory; label: string }[];
  };
  projects: ProjectItem[];
  skillsSection: {
    heading: string;
    intro: string;
  };
  skillGroups: SkillGroup[];
  footerData: {
    heading: string;
    body: string;
    copyright: string;
    links: SocialLink[];
  };
}

export const portfolioContent: Record<Lang, PortfolioContent> = {
  fa: {
    siteMeta: {
      brand: "برهان",
      title: "برهان | برنامه‌نویس فول‌استک و سازنده اتوماسیون‌های هوشمند",
      description:
        "پورتفولیوی شخصی برهان، توسعه‌دهنده فول‌استک با تمرکز بر Next.js، Node.js، معماری تمیز و پیاده‌سازی سیستم‌های اتوماسیون و ایجنت‌های هوشمند.",
    },
    ui: {
      skipLink: "رفتن به محتوای اصلی",
      navAriaLabel: "ناوبری اصلی",
      mobileNavAriaLabel: "ناوبری موبایل",
      menuOpenLabel: "باز کردن منو",
      menuCloseLabel: "بستن منو",
      filterAriaLabel: "فیلتر پروژه‌ها",
      techAriaLabel: "تکنولوژی‌ها",
      themeLightLabel: "فعال‌سازی حالت روشن",
      themeDarkLabel: "فعال‌سازی حالت تیره",
      themeLightTitle: "حالت روشن",
      themeDarkTitle: "حالت تیره",
      langGroupLabel: "انتخاب زبان",
      scrollTopLabel: "بازگشت به بالای صفحه",
    },
    navItems: [
      { label: "پروژه‌ها", href: "#projects" },
      { label: "مهارت‌ها", href: "#skills" },
      { label: "ارتباط", href: "#contact" },
    ],
    heroData: {
      name: "برهان",
      avatarImage: `${BASE_PATH}/images/borhan-avatar.webp`,
      avatarAlt: "تصویر پروفایل برهان",
      role: "برنامه‌نویس فول‌استک و سازنده اتوماسیون‌های هوشمند",
      summary:
        "رابط‌های کاربری سریع، خوانا و قابل نگهداری می‌سازم و کارهای تکراری را با ورک‌فلوهای خودکار و ابزارهای هوش مصنوعی به سیستم‌های قابل اتکا تبدیل می‌کنم.",
      primaryCta: {
        label: "مشاهده پروژه‌ها",
        href: "#projects",
      },
      secondaryCta: {
        label: "ارتباط در تلگرام",
        href: "https://t.me/DEVELOPER1245",
      },
      focusHeading: "حوزه‌های تمرکز",
      focusAreas: [
        {
          id: "nextjs",
          term: "Next.js",
          detail: "ساخت اپلیکیشن‌های وب سریع با رندرینگ بهینه و ساختار ماژولار",
          previewImage: `${BASE_PATH}/images/projects/shopsphere.png`,
          previewAlt: "اسکرین‌شات واقعی صفحه اصلی فروشگاه آنلاین شاپسفیر",
          previewCaption: "شاپسفیر، رابط فروشگاهی و داشبورد مدیریت",
          previewHost: "b0rhandev.github.io/shopsphere",
          isLtr: true,
        },
        {
          id: "clean-arch",
          term: "معماری تمیز",
          detail: "تفکیک لایه داده، کامپوننت‌های مستقل و کد قابل توسعه با TypeScript",
          previewImage: `${BASE_PATH}/images/projects/khanezad.png`,
          previewAlt: "اسکرین‌شات واقعی صفحه اصلی فروشگاه دکوراسیون خانه‌زاد",
          previewCaption: "خانه‌زاد، فروشگاه دکوراسیون و پنل مدیریت",
          previewHost: "b0rhandev.github.io/khanehzad-admin",
          isLtr: false,
        },
        {
          id: "ai-agents",
          term: "AI Agents",
          detail: "اتصال وب‌هوک‌ها و سرویس‌های هوش مصنوعی برای خودکارسازی جریان کار",
          previewImage: `${BASE_PATH}/images/projects/automation-ui.jpg`,
          previewAlt:
            "تصویر رابط کاربری ورک‌فلو اتوماسیون شامل گره‌های Webhook، AI Agent، LangChain، Telegram و Database",
          previewCaption: "اتوماسیون، اتصال وب‌هوک‌ها و ایجنت‌های هوشمند",
          previewHost: "workflow / ai-agents-pipeline",
          isLtr: true,
        },
      ],
    },
    projectsSection: {
      heading: "پروژه‌ها",
      intro:
        "مجموعه‌ای از پروژه‌های وب و جریان‌های خودکار که از طراحی ساختار تا اجرای نهایی پیاده‌سازی شده‌اند.",
      filters: [
        { id: "all", label: "همه پروژه‌ها" },
        { id: "frontend", label: "توسعه فرانت‌اند" },
        { id: "automation", label: "اتوماسیون هوشمند" },
      ],
    },
    projects: [
      {
        id: "shopsphere",
        title: "شاپسفیر",
        subtitle: "ShopSphere",
        category: "frontend",
        description:
          "فروشگاه اینترنتی و داشبورد مدیریت با تمرکز بر ساختار تمیز کامپوننت‌ها، مرور روان محصولات و تجربه کاربری یکپارچه در نمایشگرهای موبایل و دسکتاپ.",
        tags: ["Next.js", "Tailwind CSS"],
        bannerImage: `${BASE_PATH}/images/projects/shopsphere.png`,
        bannerAlt:
          "اسکرین‌شات واقعی صفحه اصلی فروشگاه آنلاین شاپسفیر با منوی جستجو و بنر تکنولوژی",
        demoUrl: "https://b0rhandev.github.io/shopsphere/",
        demoLabel: "مشاهده دمو",
        layout: "spread-right",
      },
      {
        id: "khanezad",
        title: "خانه‌زاد",
        subtitle: "Khanehzad",
        category: "frontend",
        description:
          "رابط کاربری فروشگاه دکوراسیون داخلی و پنل مدیریت محصولات با طراحی منظم، صفحات دسته‌بندی روشن و ساختار سریع بر پایه \u2066Vite\u2069 ساخته شده است.",
        tags: ["React", "Vite", "Tailwind CSS"],
        bannerImage: `${BASE_PATH}/images/projects/khanezad.png`,
        bannerAlt: "اسکرین‌شات واقعی صفحه اصلی فروشگاه دکوراسیون داخلی خانه‌زاد",
        demoUrl: "https://b0rhandev.github.io/khanehzad-admin/",
        demoLabel: "مشاهده دمو",
        layout: "spread-left",
      },
      {
        id: "weather-app",
        title: "داشبورد هواشناسی",
        subtitle: "Weather App",
        category: "frontend",
        description:
          "اپلیکیشن تعاملی نمایش وضعیت آب‌وهوا با شهرهای ذخیره‌شده، پیش‌بینی ۲۴ ساعته و ۷ روزه، شاخص‌های اصلی جوی و چیدمان واکنش‌گرا برای بررسی سریع روزمره.",
        tags: ["JavaScript", "Tailwind CSS"],
        bannerImage: `${BASE_PATH}/images/projects/weather-v2.png`,
        bannerAlt:
          "اسکرین‌شات واقعی داشبورد هواشناسی برهان با شهرهای ذخیره‌شده، وضعیت فعلی و پیش‌بینی ۲۴ ساعته",
        demoUrl: "https://b0rhandev.github.io/weather-app/",
        demoLabel: "مشاهده دمو",
        layout: "spread-right",
      },
      {
        id: "smart-automation",
        title: "اتوماسیون و ایجنت‌های هوشمند",
        subtitle: "Automation & AI Agents",
        category: "automation",
        description:
          "طراحی ورک‌فلوهای خودکار، مدیریت وب‌هوک‌ها و اتصال ابزارهای هوش مصنوعی برای کاهش کارهای دستی و یکپارچه‌سازی سرویس‌ها.",
        tags: ["n8n", "LangChain", "Webhooks"],
        bannerImage: `${BASE_PATH}/images/projects/automation-ui.jpg`,
        bannerAlt:
          "تصویر رابط کاربری ورک‌فلو اتوماسیون هوشمند با اتصال Webhook، AI Agent، LangChain، Telegram و Database",
        statusLabel: "پیاده‌سازی اختصاصی برای جریان‌های کاری",
        layout: "spread-left",
      },
    ],
    skillsSection: {
      heading: "مهارت‌ها و ابزارها",
      intro:
        "فناوری‌ها و اصول مهندسی که پایه اصلی کارهای من در توسعه فول‌استک و اتوماسیون هستند.",
    },
    skillGroups: [
      {
        id: "fullstack",
        title: "توسعه فول‌استک",
        summary:
          "پیاده‌سازی رابط‌های سریع و سرویس‌های سمت سرور با ساختار استاندارد و قابل نگهداری.",
        items: [
          { name: "Next.js", note: "App Router و بهینه‌سازی بارگذاری" },
          { name: "React.js", note: "طراحی کامپوننت‌های مستقل و مدیریت وضعیت" },
          { name: "TypeScript", note: "تایپ‌بندی دقیق و کاهش خطاهای زمان اجرا" },
          { name: "Tailwind CSS", note: "سیستم استایل‌دهی منسجم و واکنش‌گرا" },
          { name: "Node.js", note: "توسعه منطق سمت سرور و APIها" },
          { name: "Clean Code", note: "معماری ماژولار، خوانایی و جداسازی داده" },
        ],
      },
      {
        id: "automation",
        title: "هوش مصنوعی و اتوماسیون",
        summary:
          "ساخت مسیرهای خودکار برای اتصال سرویس‌ها و اجرای وظایف تکراری.",
        items: [
          { name: "n8n", note: "طراحی و زمان‌بندی ورک‌فلوهای چندمرحله‌ای" },
          { name: "LangChain", note: "اتصال مدل‌های زبانی به داده و ابزارها" },
          { name: "AI Agents", note: "طراحی ایجنت‌های وظیفه‌محور و قابل کنترل" },
        ],
      },
    ],
    footerData: {
      heading: "پروژه‌ای دارید یا دنبال همکاری هستید؟",
      body: "برای همکاری یا گفتگو درباره پروژه می‌توانید از طریق تلگرام یا گیت‌هاب در ارتباط باشید.",
      copyright: "همه حقوق محفوظ است.",
      links: [
        {
          label: "تلگرام",
          handle: "@DEVELOPER1245",
          href: "https://t.me/DEVELOPER1245",
        },
        {
          label: "گیت‌هاب",
          handle: "github.com/b0rhandev",
          href: "https://github.com/b0rhandev",
        },
        {
          label: "تماس",
          handle: "09139701624",
          href: "tel:+989139701624",
        },
      ],
    },
  },
  en: {
    siteMeta: {
      brand: "Borhan",
      title: "Borhan | Full-Stack Developer & AI Automation Builder",
      description:
        "Personal portfolio of Borhan, a full-stack developer focused on Next.js, Node.js, clean architecture, and reliable AI automation workflows.",
    },
    ui: {
      skipLink: "Skip to main content",
      navAriaLabel: "Primary navigation",
      mobileNavAriaLabel: "Mobile navigation",
      menuOpenLabel: "Open menu",
      menuCloseLabel: "Close menu",
      filterAriaLabel: "Filter projects",
      techAriaLabel: "Technologies",
      themeLightLabel: "Switch to light mode",
      themeDarkLabel: "Switch to dark mode",
      themeLightTitle: "Light mode",
      themeDarkTitle: "Dark mode",
      langGroupLabel: "Language switcher",
      scrollTopLabel: "Back to top",
    },
    navItems: [
      { label: "Projects", href: "#projects" },
      { label: "Skills", href: "#skills" },
      { label: "Contact", href: "#contact" },
    ],
    heroData: {
      name: "Borhan",
      avatarImage: `${BASE_PATH}/images/borhan-avatar.webp`,
      avatarAlt: "Borhan profile avatar",
      role: "Full-Stack Developer and AI Automation Builder",
      summary:
        "I build fast, maintainable web interfaces and turn repetitive operational tasks into dependable automated workflows powered by modern AI tooling.",
      primaryCta: {
        label: "View projects",
        href: "#projects",
      },
      secondaryCta: {
        label: "Message on Telegram",
        href: "https://t.me/DEVELOPER1245",
      },
      focusHeading: "Focus areas",
      focusAreas: [
        {
          id: "nextjs",
          term: "Next.js",
          detail: "Fast web applications with optimized rendering and modular structure",
          previewImage: `${BASE_PATH}/images/projects/shopsphere.png`,
          previewAlt: "Live screenshot of the ShopSphere online storefront",
          previewCaption: "ShopSphere, storefront UI and admin dashboard",
          previewHost: "b0rhandev.github.io/shopsphere",
          isLtr: true,
        },
        {
          id: "clean-arch",
          term: "Clean Architecture",
          detail: "Separated data layers, independent components, and strict TypeScript",
          previewImage: `${BASE_PATH}/images/projects/khanezad.png`,
          previewAlt: "Live screenshot of the Khanehzad interior decor storefront",
          previewCaption: "Khanehzad, decor catalog and management panel",
          previewHost: "b0rhandev.github.io/khanehzad-admin",
          isLtr: true,
        },
        {
          id: "ai-agents",
          term: "AI Agents",
          detail: "Connecting webhooks and language models to automate daily workflows",
          previewImage: `${BASE_PATH}/images/projects/automation-ui.jpg`,
          previewAlt:
            "Workflow automation interface connecting Webhook, AI Agent, LangChain, Telegram, and Database nodes",
          previewCaption: "Automation, webhooks and task-focused AI agents",
          previewHost: "workflow / ai-agents-pipeline",
          isLtr: true,
        },
      ],
    },
    projectsSection: {
      heading: "Projects",
      intro:
        "A selection of web interfaces and automation pipelines taken from initial architecture to working delivery.",
      filters: [
        { id: "all", label: "All projects" },
        { id: "frontend", label: "Frontend" },
        { id: "automation", label: "Automation" },
      ],
    },
    projects: [
      {
        id: "shopsphere",
        title: "ShopSphere",
        subtitle: "E-Commerce & Dashboard",
        category: "frontend",
        description:
          "An online storefront and management dashboard structured around reusable components, smooth product browsing, and responsive layouts across mobile and desktop.",
        tags: ["Next.js", "Tailwind CSS"],
        bannerImage: `${BASE_PATH}/images/projects/shopsphere.png`,
        bannerAlt: "Live screenshot of the ShopSphere homepage with search and hero banner",
        demoUrl: "https://b0rhandev.github.io/shopsphere/",
        demoLabel: "Open live demo",
        layout: "spread-right",
      },
      {
        id: "khanezad",
        title: "Khanehzad",
        subtitle: "Interior Decor & Admin Panel",
        category: "frontend",
        description:
          "Storefront interface and product management panel for an interior decor catalog with clear category pages and a fast Vite build.",
        tags: ["React", "Vite", "Tailwind CSS"],
        bannerImage: `${BASE_PATH}/images/projects/khanezad.png`,
        bannerAlt: "Live screenshot of the Khanehzad interior decor storefront",
        demoUrl: "https://b0rhandev.github.io/khanehzad-admin/",
        demoLabel: "Open live demo",
        layout: "spread-left",
      },
      {
        id: "weather-app",
        title: "Weather Dashboard",
        subtitle: "Forecast Web App",
        category: "frontend",
        description:
          "An interactive weather dashboard featuring saved cities, 24-hour and 7-day forecasts, key atmospheric metrics, and a responsive layout built for quick daily checks.",
        tags: ["JavaScript", "Tailwind CSS"],
        bannerImage: `${BASE_PATH}/images/projects/weather-v2.png`,
        bannerAlt:
          "Live screenshot of the updated Borhan Weather dashboard showing saved cities, current conditions, and a 24-hour forecast",
        demoUrl: "https://b0rhandev.github.io/weather-app/",
        demoLabel: "Open live demo",
        layout: "spread-right",
      },
      {
        id: "smart-automation",
        title: "Smart Automation & AI Agents",
        subtitle: "n8n & LangChain Pipelines",
        category: "automation",
        description:
          "Custom automated workflows, webhook orchestration, and AI tool integrations designed to cut manual overhead and connect external services.",
        tags: ["n8n", "LangChain", "Webhooks"],
        bannerImage: `${BASE_PATH}/images/projects/automation-ui.jpg`,
        bannerAlt:
          "Node-based workflow automation interface linking Webhook, AI Agent, LangChain, Telegram, and Database",
        statusLabel: "Built as custom client workflows",
        layout: "spread-left",
      },
    ],
    skillsSection: {
      heading: "Skills and Tools",
      intro:
        "Core technologies and engineering practices I rely on for full-stack development and automation.",
    },
    skillGroups: [
      {
        id: "fullstack",
        title: "Full-Stack Development",
        summary:
          "Building fast web interfaces and maintainable server-side services with clean standards.",
        items: [
          { name: "Next.js", note: "App Router and rendering optimization" },
          { name: "React.js", note: "Modular components and state management" },
          { name: "TypeScript", note: "Strict typing for fewer runtime bugs" },
          { name: "Tailwind CSS", note: "Consistent, responsive styling systems" },
          { name: "Node.js", note: "Server-side runtime and API development" },
          { name: "Clean Code", note: "Separation of data and readable modules" },
        ],
      },
      {
        id: "automation",
        title: "AI and Automation",
        summary:
          "Designing automated pipelines to connect services and eliminate manual work.",
        items: [
          { name: "n8n", note: "Multi-step workflows and scheduled runs" },
          { name: "LangChain", note: "Connecting language models to tools and data" },
          { name: "AI Agents", note: "Scoped, controllable task-oriented agents" },
        ],
      },
    ],
    footerData: {
      heading: "Got a project in mind?",
      body: "If you need a web app, a Node.js backend, or an automated workflow, send me a message on Telegram. My code is also on GitHub.",
      copyright: "All rights reserved.",
      links: [
        {
          label: "Telegram",
          handle: "@DEVELOPER1245",
          href: "https://t.me/DEVELOPER1245",
        },
        {
          label: "GitHub",
          handle: "github.com/b0rhandev",
          href: "https://github.com/b0rhandev",
        },
        {
          label: "Phone",
          handle: "+98 913 970 1624",
          href: "tel:+989139701624",
        },
      ],
    },
  },
};

export const siteMeta = portfolioContent.fa.siteMeta;
