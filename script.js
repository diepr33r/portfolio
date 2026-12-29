/* =========================================================
   DIEP LE — MODERN SWISS EDITORIAL & BENTO STUDIO PORTFOLIO
   Pure Vanilla JS (ES6+) · Zero Dependencies · Static GitHub Pages
   Features:
   1. Crisp Light / Dark Theme Switcher (localStorage)
   2. Full EN / VI Bilingual Localization (default: EN)
   3. Interactive Hero Capability Bento Grid (2x2 + Preview Bar)
   4. Smooth Project Category Filtering (All / Software / AI)
   5. Interactive Before / After Comparison Slider
   6. Slide-Over Project Detail Drawer (Esc + Backdrop + Preview)
   7. Centralized Fiverr Gig Links & One-Click Email Copy + Toast
   8. Scroll Spy, Reading Progress Bar, Mobile Drawer & Reveal
   ========================================================= */

(() => {
  'use strict';

  /* =======================================================
     0. CENTRALIZED FIVERR GIG LINKS
     Replace each URL with your direct Fiverr Gig URL when ready.
     ======================================================= */
  const FIVERR_GIGS = {
    // Note: Gig 2 URL slug not saved in d:\Fiver\audit\ or d:\Fiver\dieple24022_full_setup\ — using Profile URL temporarily
    'ai-visuals': 'https://www.fiverr.com/dieple24022',
    'database-ba': 'https://www.fiverr.com/dieple24022/design-a-normalized-sql-database-erd-diagram-and-schema',
    'web-automation': 'https://www.fiverr.com/dieple24022/write-python-automation-scripts-web-scrapers-and-ai-agents'
  };

  /* =======================================================
     1. BILINGUAL DICTIONARY (EN DEFAULT + FULL VI)
     ======================================================= */
  const I18N = {
    en: {
      'a11y.skip': 'Skip to main content',
      'brand.sub': 'Systems & AI studio',

      'nav.about': 'About',
      'nav.skills': 'Skills',
      'nav.projects': 'Projects',
      'nav.services': 'Services',
      'nav.contact': 'Contact',
      'nav.hire': 'Hire on Fiverr',

      'hero.availability': 'Available for Freelance & IT Projects · HCMC, VN',
      'hero.eyebrow': '01 · Overview',
      'hero.headline': 'AI Business Analyst, System Designer & Developer',
      'hero.tagline': 'Turning business requirements into structured system architecture, normalized databases, dependable web apps, and commercial product visuals.',
      'hero.ctaFiverr': 'Hire Me on Fiverr',
      'hero.ctaGithub': 'GitHub Profile',
      'hero.ctaProjects': 'View Projects',
      'hero.metric1Label': 'Institution',
      'hero.metric1Val': 'Saigon Univ (2024–2028)',
      'hero.metric2Label': 'Core focus',
      'hero.metric2Val': 'Systems · Full-Stack · AI',
      'hero.metric3Label': 'Featured work',
      'hero.metric3Val': '5 documented builds',

      'bento.kicker': 'Capability matrix',
      'bento.analysisShort': 'System & DB',
      'bento.analysisSub': 'ERD · DFD · UML · SQL',
      'bento.fullstackShort': 'Full-Stack & Desktop',
      'bento.fullstackSub': 'NestJS · Next.js · JavaFX',
      'bento.aiShort': 'AI Product Visuals',
      'bento.aiSub': 'Studio Scenes · Mockups',
      'bento.automationShort': 'Automation & Plugins',
      'bento.automationSub': 'Python · Figma Plugin API',

      'about.eyebrow': '02 · About',
      'about.title': 'About Me',
      'about.subtitle': 'Combining structured software engineering discipline with creative AI production.',
      'about.bioKicker': 'Profile brief',
      'about.roleShort': 'AI Business Analyst · System Designer · Developer',
      'about.description': '20-year-old Information Technology student at Saigon University (Cohort 2024–2028), specializing in System Analysis (ERD, DFD, UML, API Contracts), Full-Stack Web Development, and AI-assisted digital production. Experienced in turning complex operational workflows into clean software architectures and polished visual assets for businesses and online stores.',
      'about.note': 'Every business problem starts with clean data modeling, clear API boundaries, and user-ready execution.',
      'about.hl1Title': 'Structured System Blueprinting',
      'about.hl1Desc': 'Translating ambiguous workflows into normalized databases, ERD/DFD/UML specs, and solid API contracts.',
      'about.hl2Title': 'End-to-End Engineering',
      'about.hl2Desc': 'Building reliable backend concurrency logic, web dashboards, desktop apps, and Figma developer plugins.',
      'about.hl3Title': 'AI-Powered Commercial Visuals',
      'about.hl3Desc': 'Producing studio-grade e-commerce mockups, lighting composites, and automated creative workflows.',
      'about.factsKicker': 'Fact sheet',
      'about.ctaFiverr': 'View Fiverr Profile',
      'about.ctaGithub': 'Explore GitHub Repositories',

      'spec.statusBadge': 'Open',
      'spec.nameLabel': 'Full name',
      'spec.ageLabel': 'Age / cohort',
      'spec.ageVal': '20 · Cohort 2024–2028',
      'spec.uniLabel': 'University',
      'spec.uniVal': 'Saigon University (IT)',
      'spec.locLabel': 'Base location',
      'spec.locVal': 'Ho Chi Minh City, Vietnam',
      'spec.langLabel': 'Working languages',
      'spec.langVal': 'English & Vietnamese',
      'spec.statusLabel': 'Freelance status',
      'spec.statusVal': 'Open on Fiverr',

      'skills.eyebrow': '03 · Skills',
      'skills.title': 'Skills & Technologies',
      'skills.subtitle': 'Structured across system analysis, full-stack engineering, and AI-assisted visual production.',
      'skills.cat1Title': 'System Analysis & Database',
      'skills.cat1Desc': 'Turning business logic into clean, normalized relational schemas, formal diagrams, and well-defined API specifications.',
      'skills.cat2Title': 'Software & Web Development',
      'skills.cat2Desc': 'Full-stack web platforms, transactional backends, desktop retail software, and containerized workflows.',
      'skills.cat3Title': 'AI & Visual Creation',
      'skills.cat3Desc': 'Commercial product photography, AI creative automation, and custom Figma UI plugins connecting design to code.',

      'projects.eyebrow': '04 · Selected work',
      'projects.title': 'Featured Projects',
      'projects.subtitle': 'Selected system architectures, full-stack builds, desktop tools, and AI visual packs.',
      'projects.filterAll': 'All',
      'projects.filterSoftware': 'Software & Systems',
      'projects.filterAI': 'AI & Visuals',
      'projects.catSoftware': 'Software & Systems',
      'projects.catAI': 'AI & Visuals',
      'projects.inspect': 'Inspect Architecture',
      'projects.featuredBadge': 'Featured Showcase',
      'projects.beforeLabel': 'Before · Raw',
      'projects.afterLabel': 'After · Studio',
      'projects.dragHint': 'Drag to compare',

      'proj.brewlite.title': 'BrewLite — Cashless Coffee Ordering & Inventory System',
      'proj.brewlite.desc': 'Engineered Orders and Inventory modules featuring an Order State Machine, Optimistic Locking for concurrency control, and automated ingredient-level recipe deduction.',
      'proj.javafx.title': 'JavaFX-to-Figma View Exporter & LaptopShop Desktop App',
      'proj.javafx.desc': 'Built a desktop retail management application alongside a custom JavaScript Figma plugin that converts Swing/JavaFX UI views directly into editable Figma design layers.',
      'proj.electronics.title': 'Electronics E-Commerce & Receipt Management Web App',
      'proj.electronics.desc': 'Developed an online electronics storefront paired with an administrative dashboard for product catalog, inventory, and receipt tracking.',
      'proj.milktea.title': 'Milk Tea Shop System Architecture & Database Modeling',
      'proj.milktea.desc': 'Designed end-to-end system analysis diagrams and a fully normalized relational database schema for point-of-sale and inventory workflows.',
      'proj.aivisuals.title': 'AI Commercial Product Visuals & E-Commerce Mockups',
      'proj.aivisuals.desc': 'Produced studio and lifestyle product photography and social media visual packs for consumer audio and retail brands.',

      'services.eyebrow': '05 · Services',
      'services.title': 'Freelance Services',
      'services.subtitle': 'Structured deliverables tailored for e-commerce brands, startups, and technical teams via Fiverr.',
      'services.popularBadge': 'Most Popular',
      'services.metaDeliveryLabel': 'Delivery',
      'services.metaScopeLabel': 'Starting Price',
      'services.s1Title': 'AI Product Visuals & Mockups',
      'services.s1Desc': 'Studio-grade product scenes, background replacement, and ad creatives for e-commerce stores.',
      'services.s1Delivery': '24–48 Hours',
      'services.s1Scope': 'From $15',
      'services.s1b1': 'Studio & lifestyle scene compositing',
      'services.s1b2': 'Consistent lighting & realistic shadows',
      'services.s1b3': 'Ready-to-run e-commerce & social ad packs',
      'services.s2Title': 'Database Design (ERD & SQL) & System Analysis',
      'services.s2Desc': 'Normalized schemas, ERD/DFD/UML documentation, and optimized SQL queries.',
      'services.s2Delivery': '2–4 Days',
      'services.s2Scope': 'From $10',
      'services.s2b1': '3NF / BCNF Relational Schema design',
      'services.s2b2': 'Complete ERD, DFD, UML & API Specs',
      'services.s2b3': 'PostgreSQL / MySQL DDL & query tuning',
      'services.s3Title': 'Python Automation & AI Agents',
      'services.s3Desc': 'Custom Python automation scripts, public web scrapers, and LLM-powered AI agents.',
      'services.s3Delivery': '2–5 Days',
      'services.s3Scope': 'From $20',
      'services.s3b1': 'Python file, CSV & Excel automation scripts',
      'services.s3b2': 'Public-data web scraping (CSV/JSON/SQL)',
      'services.s3b3': 'Custom AI agents with LLM API tool calls',
      'services.orderCta': 'Order on Fiverr',
      'services.trust1': '100% Original Architecture & Visuals',
      'services.trust2': 'Clear Documentation & Revisions',
      'services.trust3': 'Direct English / Vietnamese Communication',

      'contact.eyebrow': '06 · Contact',
      'contact.response': 'Fast Response · GMT+7',
      'contact.title': "Let's Build Something Structured & Impactful",
      'contact.lead': 'Need a normalized database architecture, a dependable web app, or studio product visuals? Reach out by email or start a project on Fiverr.',
      'contact.emailLabel': 'Direct email',
      'contact.copyBtn': 'Copy Email',
      'contact.copiedBtn': 'Copied',
      'contact.slaTitle': 'Availability & SLA',
      'contact.slaVal': 'Fast Reply · GMT+7 (VN)',
      'contact.locTitle': 'Location',
      'contact.locVal': 'Ho Chi Minh City, Vietnam',

      'footer.rights': 'Built with Pure HTML5, CSS3 & JavaScript',
      'footer.top': 'Back to top',

      'drawer.highlightsTitle': 'Key engineering highlights',
      'drawer.stackTitle': 'Tech stack',
      'drawer.ctaFiverr': 'Request Similar Solution on Fiverr',
      'drawer.ctaSource': 'View Source on GitHub',
      'drawer.ctaDemo': 'Open Live Demo',

      'theme.toDark': 'Switch to dark theme',
      'theme.toLight': 'Switch to light theme',
      'toast.emailCopied': 'Copied dle69669@gmail.com to clipboard',
      'toast.langSwitched': 'Switched interface to English (EN)',
      'toast.themeDark': 'Dark mode enabled',
      'toast.themeLight': 'Light mode enabled'
    },

    vi: {
      'a11y.skip': 'Chuyển đến nội dung chính',
      'brand.sub': 'Hệ thống & AI studio',

      'nav.about': 'Giới thiệu',
      'nav.skills': 'Kỹ năng',
      'nav.projects': 'Dự án',
      'nav.services': 'Dịch vụ',
      'nav.contact': 'Liên hệ',
      'nav.hire': 'Thuê trên Fiverr',

      'hero.availability': 'Sẵn sàng nhận dự án Freelance & CNTT · TP.HCM',
      'hero.eyebrow': '01 · Tổng quan',
      'hero.headline': 'Phân tích Nghiệp vụ AI, Thiết kế Hệ thống & Lập trình viên',
      'hero.tagline': 'Chuyển hóa yêu cầu nghiệp vụ thành kiến trúc hệ thống bài bản, cơ sở dữ liệu chuẩn hóa, ứng dụng web ổn định và hình ảnh sản phẩm thương mại.',
      'hero.ctaFiverr': 'Thuê tôi trên Fiverr',
      'hero.ctaGithub': 'Hồ sơ GitHub',
      'hero.ctaProjects': 'Xem Dự án',
      'hero.metric1Label': 'Trường đại học',
      'hero.metric1Val': 'ĐH Sài Gòn (2024–2028)',
      'hero.metric2Label': 'Trọng tâm',
      'hero.metric2Val': 'Hệ thống · Full-Stack · AI',
      'hero.metric3Label': 'Dự án tiêu biểu',
      'hero.metric3Val': '5 dự án đã hoàn thiện',

      'bento.kicker': 'Ma trận năng lực',
      'bento.analysisShort': 'Hệ thống & CSDL',
      'bento.analysisSub': 'ERD · DFD · UML · SQL',
      'bento.fullstackShort': 'Full-Stack & Desktop',
      'bento.fullstackSub': 'NestJS · Next.js · JavaFX',
      'bento.aiShort': 'Hình ảnh Sản phẩm AI',
      'bento.aiSub': 'Ảnh Studio · Mockup',
      'bento.automationShort': 'Tự động hóa & Plugin',
      'bento.automationSub': 'Python · Figma Plugin API',

      'about.eyebrow': '02 · Giới thiệu',
      'about.title': 'Về tôi',
      'about.subtitle': 'Kết hợp tư duy kỹ thuật phần mềm bài bản với quy trình sản xuất sáng tạo ứng dụng AI.',
      'about.bioKicker': 'Hồ sơ cá nhân',
      'about.roleShort': 'AI Business Analyst · System Designer · Developer',
      'about.description': 'Sinh viên năm 2 (20 tuổi) ngành Công nghệ Thông tin tại Trường Đại học Sài Gòn (Khóa 2024–2028), chuyên sâu về Phân tích Thiết kế Hệ thống (ERD, DFD, UML, API Contracts), Phát triển Web Full-Stack và sản xuất nội dung số ứng dụng AI. Có kinh nghiệm chuyển hóa quy trình vận hành phức tạp thành kiến trúc phần mềm gọn sạch và bộ hình ảnh thương mại sắc nét cho doanh nghiệp, cửa hàng trực tuyến.',
      'about.note': 'Mọi bài toán kinh doanh hiệu quả đều bắt đầu từ mô hình dữ liệu chuẩn, biên API rõ ràng và sản phẩm thực thi chỉn chu.',
      'about.hl1Title': 'Thiết kế Kiến trúc Hệ thống Chuẩn mực',
      'about.hl1Desc': 'Chuyển hóa yêu cầu nghiệp vụ thành lược đồ CSDL chuẩn hóa, sơ đồ ERD/DFD/UML và đặc tả API rõ ràng.',
      'about.hl2Title': 'Phát triển Phần mềm Toàn diện',
      'about.hl2Desc': 'Xây dựng logic xử lý đồng thời phía backend, bảng điều khiển web, ứng dụng desktop và plugin Figma tùy chỉnh.',
      'about.hl3Title': 'Hình ảnh Sản phẩm Thương mại bằng AI',
      'about.hl3Desc': 'Sản xuất mockup chuẩn studio, xử lý ánh sáng chân thực và tự động hóa quy trình thiết kế cho TMĐT.',
      'about.factsKicker': 'Thông tin nhanh',
      'about.ctaFiverr': 'Xem Hồ sơ Fiverr',
      'about.ctaGithub': 'Khám phá Kho mã nguồn GitHub',

      'spec.statusBadge': 'Sẵn sàng',
      'spec.nameLabel': 'Họ và tên',
      'spec.ageLabel': 'Tuổi / niên khóa',
      'spec.ageVal': '20 · Khóa 2024–2028',
      'spec.uniLabel': 'Đại học',
      'spec.uniVal': 'Đại học Sài Gòn (CNTT)',
      'spec.locLabel': 'Địa điểm',
      'spec.locVal': 'TP. Hồ Chí Minh, Việt Nam',
      'spec.langLabel': 'Ngôn ngữ làm việc',
      'spec.langVal': 'Tiếng Anh & Tiếng Việt',
      'spec.statusLabel': 'Trạng thái freelance',
      'spec.statusVal': 'Đang nhận dự án Fiverr',

      'skills.eyebrow': '03 · Kỹ năng',
      'skills.title': 'Kỹ năng & Công nghệ',
      'skills.subtitle': 'Phân nhóm rõ ràng theo Phân tích Hệ thống, Phát triển Phần mềm và Sáng tạo Hình ảnh AI.',
      'skills.cat1Title': 'Phân tích Hệ thống & Cơ sở dữ liệu',
      'skills.cat1Desc': 'Chuyển hóa nghiệp vụ thành lược đồ quan hệ chuẩn hóa, hệ thống sơ đồ phân tích và tài liệu API Contract.',
      'skills.cat2Title': 'Phát triển Phần mềm & Web',
      'skills.cat2Desc': 'Nền tảng web full-stack, backend xử lý giao dịch, ứng dụng bán lẻ desktop và quy trình Docker/Git.',
      'skills.cat3Title': 'AI & Sáng tạo Hình ảnh',
      'skills.cat3Desc': 'Ảnh sản phẩm thương mại AI, tự động hóa quy trình và phát triển plugin Figma kết nối thiết kế với mã nguồn.',

      'projects.eyebrow': '04 · Dự án tiêu biểu',
      'projects.title': 'Dự án tiêu biểu',
      'projects.subtitle': 'Các dự án kiến trúc hệ thống, ứng dụng web/desktop và bộ hình ảnh sản phẩm thương mại AI.',
      'projects.filterAll': 'Tất cả',
      'projects.filterSoftware': 'Phần mềm & Hệ thống',
      'projects.filterAI': 'AI & Hình ảnh',
      'projects.catSoftware': 'Phần mềm & Hệ thống',
      'projects.catAI': 'AI & Hình ảnh',
      'projects.inspect': 'Xem Chi tiết Kiến trúc',
      'projects.featuredBadge': 'Trưng bày nổi bật',
      'projects.beforeLabel': 'Trước · Ảnh gốc',
      'projects.afterLabel': 'Sau · Studio',
      'projects.dragHint': 'Kéo để so sánh',

      'proj.brewlite.title': 'BrewLite — Hệ thống Đặt cà phê Không tiền mặt & Quản lý Kho',
      'proj.brewlite.desc': 'Xây dựng phân hệ Đơn hàng và Kho tích hợp Máy trạng thái đơn hàng (Order State Machine), Khóa lạc quan (Optimistic Locking) kiểm soát đồng thời và tự động trừ định lượng nguyên liệu theo công thức.',
      'proj.javafx.title': 'Công cụ Xuất giao diện JavaFX-to-Figma & Ứng dụng LaptopShop',
      'proj.javafx.desc': 'Phát triển ứng dụng desktop quản lý bán lẻ cùng plugin Figma viết bằng JavaScript giúp chuyển đổi trực tiếp giao diện Swing/JavaFX thành các layer chỉnh sửa được trên Figma.',
      'proj.electronics.title': 'Website Thương mại Điện tử Thiết bị Điện tử & Quản lý Phiếu nhập',
      'proj.electronics.desc': 'Xây dựng gian hàng bán thiết bị điện tử trực tuyến kết hợp bảng điều khiển quản trị danh mục sản phẩm, tồn kho và theo dõi phiếu nhập/xuất.',
      'proj.milktea.title': 'Kiến trúc Hệ thống & Mô hình hóa CSDL Cửa hàng Trà sữa',
      'proj.milktea.desc': 'Thiết kế trọn bộ sơ đồ phân tích hệ thống và lược đồ cơ sở dữ liệu quan hệ chuẩn hóa hoàn chỉnh cho quy trình bán hàng POS và kiểm soát kho.',
      'proj.aivisuals.title': 'Hình ảnh Sản phẩm Thương mại AI & Mockup TMĐT',
      'proj.aivisuals.desc': 'Sản xuất bộ ảnh sản phẩm chuẩn studio, bối cảnh lifestyle và bộ ấn phẩm mạng xã hội cho các thương hiệu thiết bị âm thanh và bán lẻ.',

      'services.eyebrow': '05 · Dịch vụ',
      'services.title': 'Dịch vụ Freelance',
      'services.subtitle': 'Các gói triển khai thực tế dành cho thương hiệu TMĐT, startup và đội ngũ kỹ thuật qua Fiverr.',
      'services.popularBadge': 'Phổ biến nhất',
      'services.metaDeliveryLabel': 'Thời gian giao',
      'services.metaScopeLabel': 'Giá khởi điểm',
      'services.s1Title': 'Hình ảnh Sản phẩm AI & Mockup Studio',
      'services.s1Desc': 'Bối cảnh sản phẩm chuẩn studio, thay nền chân thực và bộ creative quảng cáo cho gian hàng TMĐT.',
      'services.s1Delivery': '24–48 Giờ',
      'services.s1Scope': 'Từ $15',
      'services.s1b1': 'Dựng bối cảnh studio & lifestyle cao cấp',
      'services.s1b2': 'Đồng bộ ánh sáng & đổ bóng tự nhiên',
      'services.s1b3': 'Bộ ảnh sẵn sàng chạy quảng cáo & sàn TMĐT',
      'services.s2Title': 'Thiết kế CSDL (ERD & SQL) & Phân tích Hệ thống',
      'services.s2Desc': 'Lược đồ chuẩn hóa, tài liệu ERD/DFD/UML bài bản và tối ưu hóa truy vấn SQL.',
      'services.s2Delivery': '2–4 Ngày',
      'services.s2Scope': 'Từ $10',
      'services.s2b1': 'Thiết kế lược đồ quan hệ chuẩn 3NF / BCNF',
      'services.s2b2': 'Đầy đủ sơ đồ ERD, DFD, UML & API Contract',
      'services.s2b3': 'Viết script DDL PostgreSQL/MySQL & tối ưu SQL',
      'services.s3Title': 'Tự động hóa Python & AI Agents',
      'services.s3Desc': 'Script Python tự động hóa, thu thập dữ liệu công khai và xây dựng AI Agent tùy chỉnh.',
      'services.s3Delivery': '2–5 Ngày',
      'services.s3Scope': 'Từ $20',
      'services.s3b1': 'Script Python xử lý file, CSV & Excel',
      'services.s3b2': 'Web scraping dữ liệu công khai (CSV/JSON/SQL)',
      'services.s3b3': 'AI Agent tùy chỉnh tích hợp API LLM',
      'services.orderCta': 'Đặt dịch vụ trên Fiverr',
      'services.trust1': '100% Kiến trúc & Hình ảnh Độc bản',
      'services.trust2': 'Tài liệu Rõ ràng & Hỗ trợ Chỉnh sửa',
      'services.trust3': 'Trao đổi Trực tiếp Anh / Việt',

      'contact.eyebrow': '06 · Liên hệ',
      'contact.response': 'Phản hồi nhanh · GMT+7',
      'contact.title': 'Cùng Xây Dựng Hệ Thống Bài Bản & Sắc Nét',
      'contact.lead': 'Bạn cần thiết kế cơ sở dữ liệu chuẩn hóa, phát triển ứng dụng web ổn định hay bộ hình ảnh sản phẩm chuẩn studio? Gửi email trực tiếp hoặc bắt đầu dự án qua Fiverr.',
      'contact.emailLabel': 'Email trực tiếp',
      'contact.copyBtn': 'Sao chép Email',
      'contact.copiedBtn': 'Đã sao chép',
      'contact.slaTitle': 'Trạng thái & Phản hồi',
      'contact.slaVal': 'Phản hồi nhanh · GMT+7 (VN)',
      'contact.locTitle': 'Địa điểm',
      'contact.locVal': 'TP. Hồ Chí Minh, Việt Nam',

      'footer.rights': 'Xây dựng bằng HTML5, CSS3 & JavaScript thuần',
      'footer.top': 'Lên đầu trang',

      'drawer.highlightsTitle': 'Điểm nhấn kỹ thuật chính',
      'drawer.stackTitle': 'Công nghệ sử dụng',
      'drawer.ctaFiverr': 'Đặt giải pháp tương tự trên Fiverr',
      'drawer.ctaSource': 'Xem Mã nguồn trên GitHub',
      'drawer.ctaDemo': 'Mở Bản Demo Trực tiếp',

      'theme.toDark': 'Chuyển sang giao diện tối',
      'theme.toLight': 'Chuyển sang giao diện sáng',
      'toast.emailCopied': 'Đã sao chép dle69669@gmail.com vào bộ nhớ tạm',
      'toast.langSwitched': 'Đã chuyển giao diện sang Tiếng Việt (VI)',
      'toast.themeDark': 'Đã bật giao diện tối',
      'toast.themeLight': 'Đã bật giao diện sáng'
    }
  };

  /* =======================================================
     2. INTERACTIVE HERO CAPABILITY BENTO DATA
     ======================================================= */
  const CAPABILITY_BENTO = {
    analysis: {
      index: '01 / 04',
      href: '#projects',
      en: {
        title: 'System Analysis & Database Architecture',
        deliverable: '3NF Schema · ERD / DFD / UML',
        desc: 'Turning complex business workflows into normalized PostgreSQL/MySQL schemas, formal analysis diagrams, and clear API contracts.',
        cta: 'View system architecture projects'
      },
      vi: {
        title: 'Phân tích Hệ thống & Kiến trúc CSDL',
        deliverable: 'Lược đồ 3NF · ERD / DFD / UML',
        desc: 'Chuyển hóa quy trình nghiệp vụ phức tạp thành cơ sở dữ liệu PostgreSQL/MySQL chuẩn hóa, sơ đồ phân tích và đặc tả API rõ ràng.',
        cta: 'Xem các dự án kiến trúc hệ thống'
      }
    },
    fullstack: {
      index: '02 / 04',
      href: '#projects',
      en: {
        title: 'Full-Stack Web & Desktop Engineering',
        deliverable: 'NestJS · Next.js · JavaFX',
        desc: 'Building transactional backends with concurrency control, responsive storefront/admin web apps, and desktop retail applications.',
        cta: 'Explore full-stack builds'
      },
      vi: {
        title: 'Phát triển Web Full-Stack & Ứng dụng Desktop',
        deliverable: 'NestJS · Next.js · JavaFX',
        desc: 'Xây dựng backend xử lý đồng thời chặt chẽ, website bán hàng kèm bảng quản trị responsive và phần mềm quản lý desktop.',
        cta: 'Khám phá dự án phần mềm'
      }
    },
    ai: {
      index: '03 / 04',
      href: '#services',
      en: {
        title: 'AI Commercial Product Visuals & Mockups',
        deliverable: '4K Studio & Lifestyle Packs',
        desc: 'Producing studio-grade product scenes, realistic contact shadows, and e-commerce ad visuals for online brands.',
        cta: 'See AI Visuals Fiverr package'
      },
      vi: {
        title: 'Hình ảnh Sản phẩm Thương mại & Mockup AI',
        deliverable: 'Bộ ảnh Studio & Lifestyle 4K',
        desc: 'Sản xuất bối cảnh sản phẩm chuẩn studio, đổ bóng tiếp xúc chân thực và ấn phẩm quảng cáo cho sàn TMĐT.',
        cta: 'Xem gói dịch vụ ảnh AI trên Fiverr'
      }
    },
    automation: {
      index: '04 / 04',
      href: '#services',
      en: {
        title: 'Workflow Automation & Custom Figma Plugins',
        deliverable: 'Python Scripts · Figma API',
        desc: 'Developing custom Python automation scripts and JavaScript Figma plugins that bridge UI codebases directly with editable design layers.',
        cta: 'View automation services'
      },
      vi: {
        title: 'Tự động hóa Quy trình & Plugin Figma Tùy chỉnh',
        deliverable: 'Python Script · Figma API',
        desc: 'Phát triển công cụ Python tự động hóa tác vụ và plugin Figma bằng JavaScript kết nối trực tiếp mã nguồn giao diện với thiết kế.',
        cta: 'Xem dịch vụ tự động hóa'
      }
    }
  };

  /* =======================================================
     2B. OPTIONAL REAL IMAGE ASSETS (SET PATHS WHEN FILES EXIST)
     Keep null while using Blueprint SVG fallbacks to guarantee
     zero HTTP 404 console/network errors in DevTools.
     ======================================================= */
  const PORTFOLIO_ASSETS = {
    avatar: null, // e.g. 'assets/avatar.jpg'
    aiBefore: null, // e.g. 'assets/projects/ai-before.jpg'
    aiAfter: null // e.g. 'assets/projects/ai-after.jpg'
  };

  /* =======================================================
     3. DETAILED PROJECT DOSSIERS (SLIDE-OVER DRAWER)
     ======================================================= */
  const PROJECT_DETAILS = {
    brewlite: {
      seq: 'Project 01',
      categoryKey: 'projects.catSoftware',
      image: null, // e.g. 'assets/projects/brewlite.jpg'
      repoUrl: 'https://github.com/diepr33r',
      demoUrl: null,
      fiverrUrl: 'https://www.fiverr.com/dieple24022/design-a-normalized-sql-database-erd-diagram-and-schema',
      stack: ['NestJS', 'Prisma', 'PostgreSQL', 'Next.js'],
      en: {
        title: 'BrewLite — Cashless Coffee Ordering & Inventory System',
        desc: 'Engineered Orders and Inventory modules featuring an Order State Machine, Optimistic Locking for concurrency control, and automated ingredient-level recipe deduction.',
        metrics: [
          { label: 'ARCHITECTURE', val: 'Modular Backend' },
          { label: 'CONCURRENCY', val: 'Optimistic Locking' },
          { label: 'WORKFLOW', val: 'Order State Machine' },
          { label: 'DATABASE', val: 'PostgreSQL + Prisma' }
        ],
        highlights: [
          'Enforced deterministic order lifecycle transitions via a strict Order State Machine.',
          'Prevented race conditions and overselling under parallel checkout using version-based Optimistic Locking.',
          'Automated ingredient-level Bill-of-Materials (BOM) deduction synchronized on confirmed orders.'
        ]
      },
      vi: {
        title: 'BrewLite — Hệ thống Đặt cà phê Không tiền mặt & Quản lý Kho',
        desc: 'Xây dựng phân hệ Đơn hàng và Kho tích hợp Máy trạng thái đơn hàng (Order State Machine), Khóa lạc quan (Optimistic Locking) kiểm soát đồng thời và tự động trừ định lượng nguyên liệu theo công thức.',
        metrics: [
          { label: 'KIẾN TRÚC', val: 'Modular Backend' },
          { label: 'ĐỒNG THỜI', val: 'Optimistic Locking' },
          { label: 'LUỒNG ĐƠN', val: 'Order State Machine' },
          { label: 'CƠ SỞ DỮ LIỆU', val: 'PostgreSQL + Prisma' }
        ],
        highlights: [
          'Kiểm soát chặt chẽ vòng đời đơn hàng bằng Máy trạng thái (Order State Machine), loại bỏ trạng thái lỗi.',
          'Ngăn xung đột ghi dữ liệu và bán âm tồn kho khi nhiều khách đặt cùng lúc bằng Optimistic Locking.',
          'Tự động khấu trừ nguyên liệu theo công thức định lượng (BOM) ngay khi đơn được xác nhận.'
        ]
      }
    },
    'javafx-figma': {
      seq: 'Project 02',
      categoryKey: 'projects.catSoftware',
      image: null, // e.g. 'assets/projects/javafx-figma.jpg'
      repoUrl: 'https://github.com/diepr33r',
      demoUrl: null,
      fiverrUrl: 'https://www.fiverr.com/dieple24022',
      stack: ['Java', 'JavaFX', 'JavaScript', 'Figma Plugin API'],
      en: {
        title: 'JavaFX-to-Figma View Exporter & LaptopShop Desktop App',
        desc: 'Built a desktop retail management application alongside a custom JavaScript Figma plugin that converts Swing/JavaFX UI views directly into editable Figma design layers.',
        metrics: [
          { label: 'DESKTOP CORE', val: 'Java OOP / JavaFX' },
          { label: 'BRIDGE TOOL', val: 'Figma Plugin API' },
          { label: 'EXPORT FORMAT', val: 'Editable Vector Nodes' },
          { label: 'DOMAIN', val: 'Retail Management' }
        ],
        highlights: [
          'Implemented LaptopShop desktop workflows covering product inventory, invoicing, and role-based UI views.',
          'Serialized Swing/JavaFX component trees (bounds, typography, colors, hierarchy) into structured JSON schemas.',
          'Authored a JavaScript Figma plugin to reconstruct exported desktop screens as editable frames and layers.'
        ]
      },
      vi: {
        title: 'Công cụ Xuất giao diện JavaFX-to-Figma & Ứng dụng LaptopShop',
        desc: 'Phát triển ứng dụng desktop quản lý bán lẻ cùng plugin Figma viết bằng JavaScript giúp chuyển đổi trực tiếp giao diện Swing/JavaFX thành các layer chỉnh sửa được trên Figma.',
        metrics: [
          { label: 'ỨNG DỤNG DESKTOP', val: 'Java OOP / JavaFX' },
          { label: 'CẦU NỐI UI', val: 'Figma Plugin API' },
          { label: 'ĐẦU RA', val: 'Layer Figma chỉnh sửa' },
          { label: 'LĨNH VỰC', val: 'Quản lý Bán lẻ' }
        ],
        highlights: [
          'Xây dựng ứng dụng desktop quản lý cửa hàng laptop gồm sản phẩm, hóa đơn và phân quyền giao diện.',
          'Trích xuất cây thành phần Swing/JavaFX (tọa độ, kích thước, màu sắc, phân cấp) thành JSON chuẩn.',
          'Viết plugin Figma bằng JavaScript tái tạo trực tiếp màn hình desktop thành các frame chỉnh sửa linh hoạt.'
        ]
      }
    },
    'electronics-web': {
      seq: 'Project 03',
      categoryKey: 'projects.catSoftware',
      image: null, // e.g. 'assets/projects/electronics-web.jpg'
      repoUrl: 'https://github.com/diepr33r',
      demoUrl: null,
      fiverrUrl: 'https://www.fiverr.com/dieple24022',
      stack: ['HTML5', 'CSS3', 'JavaScript'],
      en: {
        title: 'Electronics E-Commerce & Receipt Management Web App',
        desc: 'Developed an online electronics storefront paired with an administrative dashboard for product catalog, inventory, and receipt tracking.',
        metrics: [
          { label: 'INTERFACE', val: 'Storefront + Admin' },
          { label: 'TECH CORE', val: 'Vanilla HTML/CSS/JS' },
          { label: 'OPERATIONS', val: 'Catalog & Receipts' },
          { label: 'UX FOCUS', val: 'Responsive Grid' }
        ],
        highlights: [
          'Designed an intuitive customer catalog with category filtering, search, and shopping cart interactions.',
          'Created an admin workspace to manage product listings, stock levels, and incoming/outgoing receipts.',
          'Built with clean, dependency-free HTML5, CSS3, and modular JavaScript for fast static deployment.'
        ]
      },
      vi: {
        title: 'Website Thương mại Điện tử Thiết bị Điện tử & Quản lý Phiếu nhập',
        desc: 'Xây dựng gian hàng bán thiết bị điện tử trực tuyến kết hợp bảng điều khiển quản trị danh mục sản phẩm, tồn kho và theo dõi phiếu nhập/xuất.',
        metrics: [
          { label: 'GIAO DIỆN', val: 'Gian hàng + Quản trị' },
          { label: 'CÔNG NGHỆ', val: 'HTML5 / CSS3 / JS thuần' },
          { label: 'NGHIỆP VỤ', val: 'Danh mục & Phiếu nhập' },
          { label: 'TRẢI NGHIỆM', val: 'Chuẩn Responsive' }
        ],
        highlights: [
          'Thiết kế gian hàng sản phẩm trực quan với tìm kiếm, lọc danh mục và giỏ hàng mượt mà.',
          'Xây dựng giao diện quản trị để cập nhật danh mục sản phẩm, số lượng tồn kho và theo dõi phiếu nhập.',
          'Triển khai gọn nhẹ bằng HTML5, CSS3 và JavaScript thuần không phụ thuộc thư viện ngoài.'
        ]
      }
    },
    'milktea-db': {
      seq: 'Project 04',
      categoryKey: 'projects.catSoftware',
      image: null, // e.g. 'assets/projects/milktea-db.jpg'
      repoUrl: 'https://github.com/diepr33r',
      demoUrl: null,
      fiverrUrl: 'https://www.fiverr.com/dieple24022/design-a-normalized-sql-database-erd-diagram-and-schema',
      stack: ['DFD', 'ERD', 'Relational Schema', 'SQL'],
      en: {
        title: 'Milk Tea Shop System Architecture & Database Modeling',
        desc: 'Designed end-to-end system analysis diagrams and a fully normalized relational database schema for point-of-sale and inventory workflows.',
        metrics: [
          { label: 'MODELING', val: 'DFD + ERD Complete' },
          { label: 'NORMALIZATION', val: '3NF Compliant' },
          { label: 'WORKFLOWS', val: 'POS & Stock Control' },
          { label: 'DELIVERABLE', val: 'Production SQL DDL' }
        ],
        highlights: [
          'Mapped Context Diagram and multi-level Data Flow Diagrams (DFD) covering ordering, toppings, and restocking.',
          'Eliminated data redundancy and update anomalies through full relational normalization up to 3NF.',
          'Authored SQL DDL constraints, foreign keys, and reporting queries for daily revenue and stock alerts.'
        ]
      },
      vi: {
        title: 'Kiến trúc Hệ thống & Mô hình hóa CSDL Cửa hàng Trà sữa',
        desc: 'Thiết kế trọn bộ sơ đồ phân tích hệ thống và lược đồ cơ sở dữ liệu quan hệ chuẩn hóa hoàn chỉnh cho quy trình bán hàng POS và kiểm soát kho.',
        metrics: [
          { label: 'MÔ HÌNH HÓA', val: 'Đầy đủ DFD & ERD' },
          { label: 'CHUẨN HÓA', val: 'Đạt chuẩn 3NF' },
          { label: 'NGHIỆP VỤ', val: 'POS & Kiểm soát Kho' },
          { label: 'BÀN GIAO', val: 'SQL DDL hoàn chỉnh' }
        ],
        highlights: [
          'Xây dựng sơ đồ ngữ cảnh và DFD đa cấp cho nghiệp vụ gọi món, chọn topping và nhập nguyên liệu.',
          'Loại bỏ dư thừa dữ liệu và dị thường cập nhật bằng chuẩn hóa cơ sở dữ liệu quan hệ 3NF.',
          'Triển khai ràng buộc khóa ngoại SQL DDL và bộ truy vấn thống kê doanh thu, cảnh báo tồn kho.'
        ]
      }
    },
    'ai-visuals': {
      seq: 'Project 05',
      categoryKey: 'projects.catAI',
      image: null, // e.g. 'assets/projects/ai-after.jpg'
      repoUrl: 'https://github.com/diepr33r',
      demoUrl: null,
      fiverrUrl: 'https://www.fiverr.com/dieple24022',
      stack: ['AI Image Generation', 'Studio Lighting Compositing', 'Prompt Engineering'],
      en: {
        title: 'AI Commercial Product Visuals & E-Commerce Mockups',
        desc: 'Produced studio and lifestyle product photography and social media visual packs for consumer audio and retail brands.',
        metrics: [
          { label: 'OUTPUT GRADE', val: 'Commercial Studio' },
          { label: 'PIPELINE', val: 'AI + Compositing' },
          { label: 'VERTICALS', val: 'Audio & Retail' },
          { label: 'FORMAT', val: 'Web & Ad Creatives' }
        ],
        highlights: [
          'Preserved exact product geometry, branding, and material textures while generating realistic environments.',
          'Engineered repeatable prompt frameworks for consistent studio key/rim lighting and natural contact shadows.',
          'Delivered multi-aspect-ratio visual packs tailored for e-commerce hero banners, listings, and social ads.'
        ]
      },
      vi: {
        title: 'Hình ảnh Sản phẩm Thương mại AI & Mockup TMĐT',
        desc: 'Sản xuất bộ ảnh sản phẩm chuẩn studio, bối cảnh lifestyle và bộ ấn phẩm mạng xã hội tối ưu chuyển đổi cho các thương hiệu thiết bị âm thanh và bán lẻ.',
        metrics: [
          { label: 'CHẤT LƯỢNG', val: 'Chuẩn Studio Thương mại' },
          { label: 'QUY TRÌNH', val: 'AI + Hậu kỳ Ánh sáng' },
          { label: 'NGÀNH HÀNG', val: 'Âm thanh & Bán lẻ' },
          { label: 'ĐỊNH DẠNG', val: 'Ảnh Sàn TMĐT & Ads' }
        ],
        highlights: [
          'Giữ nguyên hình dáng, logo và chất liệu gốc của sản phẩm khi ghép vào bối cảnh thương mại mới.',
          'Xây dựng hệ thống prompt nhất quán về ánh sáng key/rim light và đổ bóng tiếp xúc chân thực.',
          'Bàn giao bộ ảnh đa tỷ lệ tối ưu cho banner gian hàng, ảnh mô tả sản phẩm và quảng cáo mạng xã hội.'
        ]
      }
    }
  };

  /* =======================================================
     STATE
     ======================================================= */
  let currentLang = 'en';
  let currentTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  let currentBentoKey = 'analysis';
  let activeDrawerProjectId = null;
  let toastTimer = null;

  /* =======================================================
     4. THEME SWITCHER (LIGHT DEFAULT / DARK OPTIONAL)
     ======================================================= */
  function updateThemeButtonA11y() {
    const btn = document.getElementById('btnThemeToggle');
    if (!btn) return;
    const dict = I18N[currentLang];
    const isDark = currentTheme === 'dark';
    btn.setAttribute('aria-pressed', String(isDark));
    const label = isDark ? dict['theme.toLight'] : dict['theme.toDark'];
    btn.setAttribute('aria-label', label);
    btn.setAttribute('title', label);
  }

  function applyTheme(theme, notify = false) {
    currentTheme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', currentTheme === 'dark' ? '#0B0D12' : '#FAFAFA');
    }

    updateThemeButtonA11y();

    try {
      localStorage.setItem('dieple_portfolio_theme', currentTheme);
    } catch (_) {}

    if (notify) {
      showToast(I18N[currentLang][currentTheme === 'dark' ? 'toast.themeDark' : 'toast.themeLight']);
    }
  }

  function initThemeSwitcher() {
    let saved = 'light';
    try {
      const stored = localStorage.getItem('dieple_portfolio_theme');
      if (stored === 'dark' || stored === 'light') saved = stored;
    } catch (_) {
      saved = 'light';
    }
    applyTheme(saved, false);

    const btn = document.getElementById('btnThemeToggle');
    if (btn) {
      btn.addEventListener('click', () => {
        applyTheme(currentTheme === 'dark' ? 'light' : 'dark', true);
      });
    }
  }

  /* =======================================================
     5. BILINGUAL LOCALIZATION (EN DEFAULT / VI)
     ======================================================= */
  function applyLanguage(lang, notify = false) {
    currentLang = lang === 'vi' ? 'vi' : 'en';
    document.documentElement.lang = currentLang;

    const dict = I18N[currentLang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    const btnEN = document.getElementById('btnLangEN');
    const btnVI = document.getElementById('btnLangVI');
    if (btnEN && btnVI) {
      btnEN.classList.toggle('active', currentLang === 'en');
      btnEN.setAttribute('aria-pressed', String(currentLang === 'en'));
      btnVI.classList.toggle('active', currentLang === 'vi');
      btnVI.setAttribute('aria-pressed', String(currentLang === 'vi'));
    }

    updateThemeButtonA11y();
    selectBentoTile(currentBentoKey);

    if (activeDrawerProjectId) {
      populateDrawer(activeDrawerProjectId);
    }

    try {
      localStorage.setItem('dieple_portfolio_lang', currentLang);
    } catch (_) {}

    if (notify) {
      showToast(dict['toast.langSwitched']);
    }
  }

  function initLanguageSwitcher() {
    let saved = 'en';
    try {
      const stored = localStorage.getItem('dieple_portfolio_lang');
      if (stored === 'vi' || stored === 'en') saved = stored;
    } catch (_) {
      saved = 'en';
    }
    applyLanguage(saved, false);

    const btnEN = document.getElementById('btnLangEN');
    const btnVI = document.getElementById('btnLangVI');
    if (btnEN) {
      btnEN.addEventListener('click', () => {
        if (currentLang !== 'en') applyLanguage('en', true);
      });
    }
    if (btnVI) {
      btnVI.addEventListener('click', () => {
        if (currentLang !== 'vi') applyLanguage('vi', true);
      });
    }
  }

  /* =======================================================
     6. INTERACTIVE HERO CAPABILITY BENTO (2x2 + PREVIEW BAR)
     ======================================================= */
  function selectBentoTile(key) {
    const item = CAPABILITY_BENTO[key] || CAPABILITY_BENTO.analysis;
    currentBentoKey = CAPABILITY_BENTO[key] ? key : 'analysis';
    const localized = item[currentLang];

    const indexEl = document.getElementById('bentoActiveIndex');
    const titleEl = document.getElementById('bentoPreviewTitle');
    const delivEl = document.getElementById('bentoPreviewDeliverable');
    const descEl = document.getElementById('bentoPreviewDesc');
    const linkEl = document.getElementById('bentoPreviewLink');
    const ctaEl = document.getElementById('bentoPreviewCta');

    if (indexEl) indexEl.textContent = item.index;
    if (titleEl) titleEl.textContent = localized.title;
    if (delivEl) delivEl.textContent = localized.deliverable;
    if (descEl) descEl.textContent = localized.desc;
    if (linkEl) linkEl.setAttribute('href', item.href);
    if (ctaEl) ctaEl.textContent = localized.cta;

    document.querySelectorAll('[data-bento-key]').forEach((tile) => {
      const active = tile.getAttribute('data-bento-key') === currentBentoKey;
      tile.classList.toggle('is-active', active);
      tile.setAttribute('aria-selected', String(active));
    });
  }

  function initHeroBento() {
    document.querySelectorAll('[data-bento-key]').forEach((tile) => {
      const key = tile.getAttribute('data-bento-key');
      tile.addEventListener('click', () => selectBentoTile(key));
    });
    selectBentoTile('analysis');
  }

  /* =======================================================
     7. PROJECT CATEGORY FILTERING
     ======================================================= */
  function initProjectFilters() {
    const grid = document.getElementById('projectsGrid');
    const filterButtons = document.querySelectorAll('.filter-bar [data-filter]');
    const cards = document.querySelectorAll('#projectsGrid .project-card');

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter') || 'all';
        if (grid) grid.setAttribute('data-active-filter', filter);

        filterButtons.forEach((b) => {
          const isActive = b === btn;
          b.classList.toggle('is-active', isActive);
          b.setAttribute('aria-selected', String(isActive));
        });

        cards.forEach((card) => {
          const cat = card.getAttribute('data-category');
          const matches = filter === 'all' || cat === filter;
          card.classList.remove('filter-enter');

          if (matches) {
            card.classList.remove('is-filtered-out');
            card.classList.add('is-visible');
            void card.offsetWidth;
            card.classList.add('filter-enter');
          } else {
            card.classList.add('is-filtered-out');
          }
        });
      });
    });
  }

  /* =======================================================
     7B. OPTIONAL REAL IMAGE HYDRATION (ZERO-404 BY DEFAULT)
     ======================================================= */
  function initOptionalAssets() {
    const mountImg = (parent, src, className, alt) => {
      if (!parent || !src) return;
      const img = document.createElement('img');
      img.className = className;
      img.src = src;
      img.alt = alt;
      img.loading = 'lazy';
      img.onload = () => img.classList.add('is-loaded');
      img.onerror = () => img.remove();
      parent.appendChild(img);
    };

    if (PORTFOLIO_ASSETS.avatar) {
      const avatarFrame = document.querySelector('[data-asset-slot="avatar"] .about-avatar-frame');
      mountImg(avatarFrame, PORTFOLIO_ASSETS.avatar, 'about-avatar-img', 'Diep Le portrait');
    }

    if (PORTFOLIO_ASSETS.aiAfter) {
      const afterLayer = document.querySelector('[data-ba-slot="after"]');
      mountImg(afterLayer, PORTFOLIO_ASSETS.aiAfter, 'ba-real-img', 'AI Studio Commercial Product Visual');
    }

    if (PORTFOLIO_ASSETS.aiBefore) {
      const beforeLayer = document.querySelector('[data-ba-slot="before"]');
      mountImg(beforeLayer, PORTFOLIO_ASSETS.aiBefore, 'ba-real-img', 'Raw Unedited Product Photo');
    }

    Object.entries(PROJECT_DETAILS).forEach(([id, detail]) => {
      if (!detail.image || id === 'ai-visuals') return;
      const thumbHost = document.querySelector(`[data-project-thumb="${id}"]`);
      if (thumbHost) {
        mountImg(thumbHost, detail.image, 'project-real-thumb', detail.en.title);
      }
    });
  }

  /* =======================================================
     8. INTERACTIVE BEFORE / AFTER COMPARE SLIDER
     ======================================================= */
  function initBeforeAfterCompare() {
    const stage = document.getElementById('baCompareStage');
    const range = document.getElementById('aiBeforeAfterRange');
    if (!stage || !range) return;

    const updateSplit = (val) => {
      const clamped = Math.min(90, Math.max(10, Number(val) || 52));
      stage.style.setProperty('--split', `${clamped}%`);
    };

    const startDragging = (e) => {
      e.stopPropagation();
      stage.classList.add('is-dragging');
      document.body.classList.add('is-ba-dragging');
      const sel = window.getSelection && window.getSelection();
      if (sel && sel.rangeCount > 0) sel.removeAllRanges();
    };

    const stopDragging = () => {
      if (!stage.classList.contains('is-dragging')) return;
      stage.classList.remove('is-dragging');
      document.body.classList.remove('is-ba-dragging');
    };

    range.addEventListener('input', (e) => {
      e.stopPropagation();
      updateSplit(e.target.value);
    });

    range.addEventListener('change', (e) => {
      e.stopPropagation();
      updateSplit(e.target.value);
    });

    range.addEventListener('click', (e) => e.stopPropagation());
    range.addEventListener('mousedown', startDragging);
    range.addEventListener('pointerdown', startDragging);
    range.addEventListener('touchstart', startDragging, { passive: true });
    range.addEventListener('selectstart', (e) => e.preventDefault());

    range.addEventListener('focus', () => {
      if (range.matches(':focus-visible')) {
        stage.classList.add('is-keyboard-focus');
      }
    });
    range.addEventListener('blur', () => {
      stage.classList.remove('is-keyboard-focus');
      stopDragging();
    });

    ['mouseup', 'pointerup', 'pointercancel', 'touchend', 'touchcancel', 'blur'].forEach((evt) => {
      window.addEventListener(evt, stopDragging, { passive: true });
    });

    updateSplit(range.value);
  }

  /* =======================================================
     9. SLIDE-OVER PROJECT DETAIL DRAWER
     ======================================================= */
  function populateDrawer(projectId) {
    const data = PROJECT_DETAILS[projectId];
    if (!data) return;

    const localized = data[currentLang];
    const dict = I18N[currentLang];

    document.getElementById('drawerProjectSeq').textContent = data.seq;
    document.getElementById('drawerProjectCat').textContent = dict[data.categoryKey] || '';
    document.getElementById('drawerProjectTitle').textContent = localized.title;
    document.getElementById('drawerProjectDesc').textContent = localized.desc;

    // Optional real image preview (auto-hidden if asset is not present)
    const previewWrap = document.getElementById('drawerVisualPreview');
    const previewImg = document.getElementById('drawerPreviewImg');
    if (previewWrap && previewImg) {
      previewWrap.hidden = true;
      previewImg.onload = null;
      previewImg.onerror = null;

      if (data.image) {
        previewImg.alt = localized.title;
        previewImg.onload = () => {
          if (activeDrawerProjectId === projectId) {
            previewWrap.hidden = false;
          }
        };
        previewImg.onerror = () => {
          previewWrap.hidden = true;
        };
        previewImg.src = data.image;
        if (previewImg.complete && previewImg.naturalWidth > 0) {
          previewWrap.hidden = false;
        }
      } else {
        previewImg.removeAttribute('src');
      }
    }

    const metricsGrid = document.getElementById('drawerMetricsGrid');
    metricsGrid.innerHTML = localized.metrics
      .map(
        (m) => `
          <div class="drawer-metric-cell">
            <span class="meta-label font-mono">${m.label}</span>
            <span class="meta-val font-mono">${m.val}</span>
          </div>
        `
      )
      .join('');

    const highlightsList = document.getElementById('drawerHighlightsList');
    highlightsList.innerHTML = localized.highlights.map((item) => `<li>${item}</li>`).join('');

    const tagsList = document.getElementById('drawerTagsList');
    tagsList.innerHTML = data.stack.map((t) => `<span class="tech-chip font-mono">${t}</span>`).join('');

    const actionsGroup = document.getElementById('drawerActionsGroup');
    if (actionsGroup) {
      const fiverrHref = data.fiverrUrl || 'https://www.fiverr.com/dieple24022';
      const repoHref = data.repoUrl || 'https://github.com/diepr33r';
      const arrowSvg = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>`;
      const demoBtn = data.demoUrl
        ? `<a href="${data.demoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-dark btn-full"><span>${dict['drawer.ctaDemo']}</span>${arrowSvg}</a>`
        : '';

      actionsGroup.innerHTML = `
        <a href="${fiverrHref}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-full"><span>${dict['drawer.ctaFiverr']}</span>${arrowSvg}</a>
        ${demoBtn}
        <a href="${repoHref}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-full"><span>${dict['drawer.ctaSource']}</span>${arrowSvg}</a>
      `;
    }
  }

  function initProjectDrawer() {
    const drawer = document.getElementById('projectDetailDrawer');
    const backdrop = document.getElementById('drawerBackdrop');
    const closeBtn = document.getElementById('btnCloseDrawer');
    if (!drawer || !backdrop) return;

    let lastTriggerEl = null;

    function openDrawer(projectId, triggerEl) {
      lastTriggerEl = triggerEl || null;
      activeDrawerProjectId = projectId;
      populateDrawer(projectId);
      backdrop.hidden = false;
      drawer.hidden = false;
      document.body.style.overflow = 'hidden';

      requestAnimationFrame(() => {
        drawer.classList.add('is-open');
      });
      if (closeBtn) closeBtn.focus();
    }

    function closeDrawer() {
      if (!activeDrawerProjectId) return;
      drawer.classList.remove('is-open');
      document.body.style.overflow = '';
      setTimeout(() => {
        drawer.hidden = true;
        backdrop.hidden = true;
        activeDrawerProjectId = null;
        if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
          lastTriggerEl.focus();
        }
      }, 240);
    }

    document.querySelectorAll('[data-open-project]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openDrawer(btn.getAttribute('data-open-project'), btn);
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    backdrop.addEventListener('click', closeDrawer);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && activeDrawerProjectId) {
        closeDrawer();
      }
    });
  }

  /* =======================================================
     10. ONE-CLICK COPY EMAIL & STUDIO TOAST
     ======================================================= */
  function showToast(message) {
    const toast = document.getElementById('studioToast');
    const text = document.getElementById('studioToastText');
    if (!toast || !text) return;

    text.textContent = message;
    toast.hidden = false;
    requestAnimationFrame(() => toast.classList.add('is-shown'));

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-shown');
      setTimeout(() => {
        toast.hidden = true;
      }, 220);
    }, 2400);
  }

  async function copyEmailToClipboard() {
    const email = 'dle69669@gmail.com';
    const btn = document.getElementById('btnCopyEmail');
    const label = document.getElementById('copyEmailLabel');

    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
        copied = true;
      }
    } catch (_) {
      copied = false;
    }

    if (!copied) {
      const textarea = document.createElement('textarea');
      textarea.value = email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        copied = true;
      } catch (_) {
        copied = false;
      }
      document.body.removeChild(textarea);
    }

    if (btn && label) {
      btn.classList.add('is-copied');
      label.textContent = I18N[currentLang]['contact.copiedBtn'];
      setTimeout(() => {
        btn.classList.remove('is-copied');
        label.textContent = I18N[currentLang]['contact.copyBtn'];
      }, 2200);
    }

    showToast(I18N[currentLang]['toast.emailCopied']);
  }

  function initCopyControls() {
    const btnCopy = document.getElementById('btnCopyEmail');
    if (btnCopy) btnCopy.addEventListener('click', copyEmailToClipboard);
  }

  /* =======================================================
     11. SCROLL SPY, PROGRESS BAR, REVEALS, MOBILE MENU & GIGS
     ======================================================= */
  function initScrollTracking() {
    const progressBar = document.getElementById('scrollProgressBar');
    const btnTop = document.getElementById('btnBackToTop');
    const footer = document.querySelector('.site-footer');
    const sections = Array.from(document.querySelectorAll('main section[id]'));
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');

    function onScroll() {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;

      if (progressBar) progressBar.style.width = `${pct.toFixed(2)}%`;

      // Auto-hide floating back-to-top when footer enters viewport (footer already has Back to top + GitHub link)
      const footerInView = footer
        ? footer.getBoundingClientRect().top < window.innerHeight - 12
        : false;
      if (btnTop) btnTop.classList.toggle('is-visible', scrollY > 360 && !footerInView);

      let matched = 'hero';
      const offset = scrollY + 180;
      for (const sec of sections) {
        if (offset >= sec.offsetTop) {
          matched = sec.id;
        }
      }

      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('data-section') === matched);
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    onScroll();

    if (btnTop) {
      btnTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  function initScrollReveal() {
    const revealEls = document.querySelectorAll('.reveal');
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = Math.min(Number(entry.target.getAttribute('data-delay') || 0), 90);
            setTimeout(() => {
              entry.target.classList.add('is-visible');
            }, delay);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px 40px 0px' }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  function initMobileMenu() {
    const toggle = document.getElementById('btnMobileMenu');
    const drawer = document.getElementById('mobileDrawer');
    if (!toggle || !drawer) return;

    function setMenu(open) {
      toggle.setAttribute('aria-expanded', String(open));
      drawer.hidden = !open;
    }

    toggle.addEventListener('click', () => {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenu(false));
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 880) setMenu(false);
    });
  }

  function initFiverrGigLinks() {
    document.querySelectorAll('[data-gig]').forEach((link) => {
      const gigKey = link.getAttribute('data-gig');
      if (gigKey && FIVERR_GIGS[gigKey]) {
        link.setAttribute('href', FIVERR_GIGS[gigKey]);
      }
    });
  }

  /* =======================================================
     BOOTSTRAP
     ======================================================= */
  document.addEventListener('DOMContentLoaded', () => {
    initThemeSwitcher();
    initLanguageSwitcher();
    initHeroBento();
    initProjectFilters();
    initOptionalAssets();
    initBeforeAfterCompare();
    initProjectDrawer();
    initFiverrGigLinks();
    initCopyControls();
    initScrollTracking();
    initScrollReveal();
    initMobileMenu();
  });
})();
