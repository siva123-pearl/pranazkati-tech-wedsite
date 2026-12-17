import type { PortfolioCategory } from '../lib/firestore-service';

export const GENERATED_ASSETS = {
  divisionTechnology: '/src/assets/images/division_technology_solutions_1797418590969.jpg',
  divisionCreativeStudio: '/src/assets/images/division_ai_creative_studio_1797418590623.jpg',
  divisionDigitalGrowth: '/src/assets/images/division_digital_growth_1797418590716.jpg',
  showcaseHealthcareErp: '/src/assets/images/showcase_healthcare_erp_1797418592099.jpg',
  showcaseCreative3dFilm: '/src/assets/images/showcase_creative_3d_film_1797418592191.jpg',
  aboutWorkspace: '/src/assets/images/about_studio_workspace_1797418594433.jpg',
  serviceMobileApps: '/src/assets/images/service_mobile_apps_1797482965185.jpg',
  serviceAiAutomation: '/src/assets/images/service_ai_automation_1797482965358.jpg',
  serviceErpWarehouse: '/src/assets/images/service_erp_warehouse_1797482964694.jpg',
  serviceDroneCinema: '/src/assets/images/service_drone_cinema_1797482965923.jpg',
  serviceSocialBranding: '/src/assets/images/service_social_branding_1797482965881.jpg',
  serviceSeoSearch: '/src/assets/images/service_seo_search_1797482965407.jpg',
} as const;

export const VERIFIED_COMPANY_INFO = {
  location: 'Salem, Tamil Nadu, India',
  email: 'hello@pranazaktitechnogang.in',
  phonePrimary: '+91 88077 88881',
  phoneSecondary: '+91 97878 57456',
  whatsappPrimaryUrl: 'https://wa.me/918807788881',
  whatsappSecondaryUrl: 'https://wa.me/919787857456',
  youtubeUrl: 'https://www.youtube.com/@pranazaktitechnogang?si=6Zt92Rti2rJNBqsc',
  youtubeHandle: '@pranazaktitechnogang',
  instagramUrl: 'https://www.instagram.com/reel/DgrIZEOKWYH/?evlk=MWVlMmRzZ2s1YjFoMA==',
  instagramHandle: '@salemprime',
  facebookUrl: 'https://www.facebook.com/share/1HCQNUgCum/',
  facebookName: 'Salem Prime',
} as const;

export interface TeamMemberProfile {
  id: string;
  employeeCode: string;
  fullName: string;
  designation: string;
  department: string;
  skills: string;
  photoUrl: string;
}

export const TEAM_MEMBERS: TeamMemberProfile[] = [
  {
    id: 'member-raja-raja-cholan',
    employeeCode: 'PZ-001',
    fullName: 'Raja Raja Cholan',
    designation: 'Team Member',
    department: 'PranaZakti Technology',
    skills: 'Software Engineering, Full-Stack Systems, Media Production',
    photoUrl: '/src/assets/team/raja_raja_cholan.png',
  },
  {
    id: 'member-prabu',
    employeeCode: 'PZ-002',
    fullName: 'Prabu',
    designation: 'Team Member',
    department: 'PranaZakti Technology',
    skills: 'Application Architecture, Mobile & Web Delivery',
    photoUrl: '/src/assets/team/prabu.png',
  },
  {
    id: 'member-sivaraman',
    employeeCode: 'PZ-003',
    fullName: 'Sivaraman',
    designation: 'Team Member',
    department: 'PranaZakti Technology',
    skills: 'Creative Studio, 4K Production & Digital Operations',
    photoUrl: '/src/assets/team/sivaraman.png',
  },
];

export const ORIGINAL_MEDIA_CHANNELS = [
  {
    id: 'media-youtube',
    title: 'PranaZakti Techno Gang',
    handle: '@pranazaktitechnogang',
    platform: 'YouTube Channel',
    description:
      'Original technology explainers, creator series, short films, and digital media productions created in Salem.',
    url: VERIFIED_COMPANY_INFO.youtubeUrl,
  },
  {
    id: 'media-salem-prime-ig',
    title: 'Salem Prime',
    handle: '@salemprime',
    platform: 'Instagram Reels Network',
    description:
      'Regional digital media storytelling, short-form commercial reels, and serialized cultural & creator content.',
    url: VERIFIED_COMPANY_INFO.instagramUrl,
  },
  {
    id: 'media-salem-prime-fb',
    title: 'Salem Prime Community',
    handle: 'Salem Prime',
    platform: 'Facebook Publishing',
    description:
      'Community media distribution, podcasts, short films, and brand amplification across regional audiences.',
    url: VERIFIED_COMPANY_INFO.facebookUrl,
  },
];

export const TECH_STACK_CATALOG = [
  { name: 'HTML5', category: 'Semantic Web' },
  { name: 'CSS3', category: 'Layout & Motion' },
  { name: 'JavaScript', category: 'Application Logic' },
  { name: 'TypeScript', category: 'Type-Safe Engineering' },
  { name: 'React', category: 'Frontend UI' },
  { name: 'Node.js', category: 'Server Runtime' },
  { name: 'Express.js', category: 'API Architecture' },
  { name: 'MongoDB', category: 'Document Database' },
  { name: 'WordPress', category: 'Editorial CMS' },
  { name: 'Android', category: 'Mobile Platform' },
  { name: 'iOS', category: 'Apple Ecosystem' },
  { name: '4K & Drone', category: 'Cinema Production' },
];

export type ApplicationCategory =
  | 'Mobile Apps'
  | 'Web & MERN'
  | 'Enterprise & AI'
  | 'Creative & Media'
  | 'Marketing & Branding';

export interface ApplicationCatalogItem {
  id: string;
  index: string;
  title: string;
  category: ApplicationCategory;
  route: string;
  summary: string;
  deliverables: string[];
  stack: string[];
}

export const COMPLETE_APPLICATION_SUITE: ApplicationCatalogItem[] = [
  {
    id: 'app-android',
    index: '01',
    title: 'Android Mobile Applications',
    category: 'Mobile Apps',
    route: '/services/mobile-app-development',
    summary: 'Native and cross-platform Android applications engineered for business operations, consumer commerce, and everyday reliability.',
    deliverables: ['Play Store Deployment', 'Push Notifications', 'Offline-Resilient Sync'],
    stack: ['Android', 'React Native', 'REST & Cloud APIs'],
  },
  {
    id: 'app-ios',
    index: '02',
    title: 'iOS Mobile Applications',
    category: 'Mobile Apps',
    route: '/services/mobile-app-development',
    summary: 'Polished Apple iOS applications built with fluid touch ergonomics, secure session auth, and real-time synchronization.',
    deliverables: ['App Store Readiness', 'Unified Web Sync', 'Role-Secured Profiles'],
    stack: ['iOS', 'React Native', 'Swift / Cloud Sync'],
  },
  {
    id: 'app-educational',
    index: '03',
    title: 'Educational Apps & E-Learning Platforms',
    category: 'Mobile Apps',
    route: '/services/mobile-app-development',
    summary: 'Interactive student learning apps, institution portals, lesson delivery systems, and progress tracking for schools and academies.',
    deliverables: ['Course & Lesson Portals', 'Student Assessments', 'Parent & Admin Dashboards'],
    stack: ['Android', 'iOS', 'React & Cloud DB'],
  },
  {
    id: 'app-custom-business',
    index: '04',
    title: 'Custom Business & SaaS Applications',
    category: 'Enterprise & AI',
    route: '/services/software-development',
    summary: 'Bespoke operational platforms, multi-user dashboards, API integrations, and cloud software engineered for exact business workflows.',
    deliverables: ['Role-Based Access Control', 'Payment & CRM Bridges', 'Audit-Ready Ledgers'],
    stack: ['TypeScript', 'Node.js', 'Express.js', 'MongoDB'],
  },
  {
    id: 'app-mern-web',
    index: '05',
    title: 'MERN Stack Web Applications',
    category: 'Web & MERN',
    route: '/services/website-development',
    summary: 'Full-stack web applications built on MongoDB, Express.js, React, and Node.js with responsive UI and scalable APIs.',
    deliverables: ['Interactive Single-Page Apps', 'Admin CMS Portals', 'Technical SEO Architecture'],
    stack: ['MongoDB', 'Express.js', 'React', 'Node.js'],
  },
  {
    id: 'app-ecommerce',
    index: '06',
    title: 'Business & E-Commerce Web Platforms',
    category: 'Web & MERN',
    route: '/services/website-development',
    summary: 'High-converting corporate websites, digital storefronts, catalog management, and integrated payment checkout flows.',
    deliverables: ['Product Catalog & Cart', 'Payment Gateway Ready', 'Conversion Landing Pages'],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'React'],
  },
  {
    id: 'app-wordpress',
    index: '07',
    title: 'WordPress & Editorial CMS Systems',
    category: 'Web & MERN',
    route: '/services/website-development',
    summary: 'Custom WordPress themes, company portals, and self-service editorial workflows allowing effortless content publishing.',
    deliverables: ['Custom WordPress Builds', 'Speed & SEO Optimization', 'Editorial Workflows'],
    stack: ['WordPress', 'HTML5 & CSS3', 'On-Page SEO'],
  },
  {
    id: 'app-healthcare',
    index: '08',
    title: 'Hospital Management Systems (HMS)',
    category: 'Enterprise & AI',
    route: '/services/healthcare-solutions',
    summary: 'End-to-end healthcare administration spanning OPD/IPD registration, doctor rosters, appointment booking, and clinical billing.',
    deliverables: ['Online Appointment Booking', 'Patient Clinical Profiles', 'Clinical Billing & Reports'],
    stack: ['Healthcare Workflows', 'Role-Secured Portal', 'Cloud Database'],
  },
  {
    id: 'app-erp',
    index: '09',
    title: 'ERP, Inventory & Billing Applications',
    category: 'Enterprise & AI',
    route: '/services/erp-business-management',
    summary: 'Modular ERP suites uniting multi-branch inventory tracking, GST/tax-ready invoicing, vendor orders, and staff approvals.',
    deliverables: ['Real-Time Inventory Control', 'Automated Invoicing', 'Multi-Branch Permissions'],
    stack: ['Modular ERP', 'Workflow Automation', 'Reporting Engine'],
  },
  {
    id: 'app-ai-automation',
    index: '10',
    title: 'AI Automation & Intelligent Assistants',
    category: 'Enterprise & AI',
    route: '/services/ai-automation',
    summary: 'Applied AI pipelines for document extraction, smart customer intake triage, private knowledge retrieval, and workflow automation.',
    deliverables: ['Document Parsing', 'Private Knowledge Q&A', 'Server-Side API Security'],
    stack: ['Gemini API', 'Node.js Proxies', 'Automated Pipelines'],
  },
  {
    id: 'app-ai-video-3d',
    index: '11',
    title: 'AI Video, Cartoon & 3D Animation',
    category: 'Creative & Media',
    route: '/creative-studio/ai-video-creation',
    summary: 'Next-generation storytelling blending generative AI cinema pipelines, 3D spatial animation, and original cartoon production.',
    deliverables: ['AI Video Generation', '3D Product & Space Animation', 'Cartoon Storytelling'],
    stack: ['Generative AI', '3D Modeling & Shaders', 'Three.js WebGL'],
  },
  {
    id: 'app-4k-drone',
    index: '12',
    title: '4K Corporate Films & Aerial Drone Production',
    category: 'Creative & Media',
    route: '/creative-studio/film-production',
    summary: 'Broadcast-grade 4K corporate films, commercial shoots, promotional reels, and stabilized aerial drone cinematography.',
    deliverables: ['4K Cinema Production', 'Aerial Drone Videography', 'Color Grading & Sound'],
    stack: ['4K Cinema Rig', 'Aerial Drone', 'Post-Production'],
  },
  {
    id: 'app-social-media',
    index: '13',
    title: 'Social Media Management & Original Media',
    category: 'Marketing & Branding',
    route: '/services/social-media-management',
    summary: 'Monthly content planning, Instagram Reels strategy, YouTube channel management (@pranazaktitechnogang & @salemprime), and community publishing.',
    deliverables: ['Monthly Content Calendars', 'Instagram Reels Strategy', 'YouTube & Facebook Publishing'],
    stack: ['YouTube', 'Instagram Reels', 'Facebook Publishing'],
  },
  {
    id: 'app-ads-seo',
    index: '14',
    title: 'SEO, Google Ads & Meta Lead Campaigns',
    category: 'Marketing & Branding',
    route: '/services/digital-marketing',
    summary: 'Search Engine Optimization, Google Search & Display campaigns, Facebook & Instagram lead ads, and full-funnel conversion tracking.',
    deliverables: ['On-Page & Local SEO', 'Google Search & Display', 'Meta Lead Campaigns'],
    stack: ['SEO & Schema.org', 'Google Ads', 'Meta Ads Manager'],
  },
  {
    id: 'app-branding',
    index: '15',
    title: 'Graphic Design & Corporate Brand Identity',
    category: 'Marketing & Branding',
    route: '/services/graphic-design-branding',
    summary: 'Logo design, comprehensive corporate brand guidelines, social ad creatives, print brochures, flyers, and executive pitch decks.',
    deliverables: ['Logo & Brand Identity', 'Brochures & Flyers', 'Corporate Pitch Decks'],
    stack: ['Brand Geometry', 'Print & Digital Design', 'Campaign Templates'],
  },
];

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServiceDefinition {
  slug: string;
  route: string;
  division: 'Technology Solutions' | 'AI Creative Studio' | 'Digital Growth';
  title: string;
  shortTitle: string;
  tagline: string;
  heroDescription: string;
  introHeading: string;
  introBody: string;
  image: string;
  imageAlt: string;
  portfolioCategory: PortfolioCategory;
  problemsSolved: { title: string; detail: string }[];
  capabilities: { title: string; description: string }[];
  benefits: string[];
  methodologyStack: string[];
  faqs: ServiceFaqItem[];
  seoTitle: string;
  seoDescription: string;
}

export interface DivisionItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  primaryRoute: string;
  services: { label: string; route: string }[];
}

export const BUSINESS_DIVISIONS: DivisionItem[] = [
  {
    id: 'technology-solutions',
    index: '01',
    title: 'Technology Solutions',
    subtitle: 'MERN Stack, Mobile Apps, Healthcare & Enterprise Software',
    description:
      'Custom software architectures, native Android & iOS mobile applications, educational apps, MERN stack web platforms, WordPress portals, hospital management systems, and modular ERP software.',
    image: GENERATED_ASSETS.divisionTechnology,
    imageAlt: 'PranaZakti Technology software engineering studio with system architecture monitors',
    primaryRoute: '/services/software-development',
    services: [
      { label: 'Custom Software Development', route: '/services/software-development' },
      { label: 'Mobile App Development (Android & iOS)', route: '/services/mobile-app-development' },
      { label: 'Website & MERN Stack Development', route: '/services/website-development' },
      { label: 'AI & Automation', route: '/services/ai-automation' },
      { label: 'Healthcare Software & HMS', route: '/services/healthcare-solutions' },
      { label: 'ERP & Business Management', route: '/services/erp-business-management' },
    ],
  },
  {
    id: 'ai-creative-studio',
    index: '02',
    title: 'AI & Creative Studio',
    subtitle: '4K Film Production, Aerial Drone, AI Video & Original Media',
    description:
      'Combining generative AI cinema pipelines, 3D animation, cartoon production, 4K corporate video, aerial drone cinematography, graphic branding, and original media channels (@pranazaktitechnogang & Salem Prime).',
    image: GENERATED_ASSETS.divisionCreativeStudio,
    imageAlt: 'Virtual production cinema stage displaying architectural 3D geometry in cobalt and violet lighting',
    primaryRoute: '/creative-studio',
    services: [
      { label: 'AI Creative Studio', route: '/creative-studio' },
      { label: 'AI Video & Cartoon Production', route: '/creative-studio/ai-video-creation' },
      { label: 'AI-Based Advertising', route: '/creative-studio/ai-advertising' },
      { label: '4K Film & Drone Production', route: '/creative-studio/film-production' },
      { label: '3D Animation & Motion Graphics', route: '/creative-studio/3d-animation' },
    ],
  },
  {
    id: 'digital-growth',
    index: '03',
    title: 'Digital Growth',
    subtitle: 'Performance Marketing, Social Management, Branding & SEO',
    description:
      'Full-funnel acquisition uniting Search Engine Optimization, Google Search & Display Ads, Meta (Facebook & Instagram) lead campaigns, Social Media Management, Reels strategy, and Graphic Design & Branding.',
    image: GENERATED_ASSETS.divisionDigitalGrowth,
    imageAlt: 'Digital growth strategy room reviewing multi-market campaign analytics',
    primaryRoute: '/services/digital-marketing',
    services: [
      { label: 'Digital Marketing', route: '/services/digital-marketing' },
      { label: 'Social Media Management', route: '/services/social-media-management' },
      { label: 'Graphic Design & Branding', route: '/services/graphic-design-branding' },
      { label: 'SEO & Local Search Services', route: '/services/seo-services' },
      { label: 'Google Search & Display Ads', route: '/services/google-ads' },
      { label: 'Meta Ads Lead Campaigns', route: '/services/meta-ads' },
    ],
  },
];

export const SERVICE_DEFINITIONS: ServiceDefinition[] = [
  {
    slug: 'software-development',
    route: '/services/software-development',
    division: 'Technology Solutions',
    title: 'Software Development',
    shortTitle: 'Software Development',
    tagline: 'Resilient custom platforms engineered for complex business operations.',
    heroDescription:
      'We architect, build, and maintain bespoke software applications tailored to your exact workflows, security standards, and long-term scale.',
    introHeading: 'Purpose-Built Software Without Off-the-Shelf Compromises',
    introBody:
      'Generic tools force growing organizations to bend their processes around rigid templates. PranaZakti Technology designs custom software ecosystems—from multi-tenant SaaS platforms to internal operational portals—that map directly to how your teams collaborate, transact, and serve customers.',
    image: GENERATED_ASSETS.divisionTechnology,
    imageAlt: 'Custom software engineering workspace at PranaZakti Technology',
    portfolioCategory: 'Web Development',
    problemsSolved: [
      { title: 'Fragmented Legacy Spreadsheets', detail: 'Consolidate disconnected manual trackers and isolated databases into a single unified operational platform.' },
      { title: 'Workflow Bottlenecks', detail: 'Eliminate repetitive handoffs and manual approvals with role-aware interfaces and automated validations.' },
      { title: 'Scaling Limitations', detail: 'Replace brittle scripts with modular cloud-ready architectures designed for concurrent multi-user reliability.' },
    ],
    capabilities: [
      { title: 'Full-Stack Web & MERN Platforms', description: 'Modern TypeScript, React, Node.js, Express, and MongoDB/SQL applications with strict API validation and role-based access control.' },
      { title: 'API & System Integrations', description: 'Secure connectors bridging payment gateways, accounting ledgers, CRMs, WhatsApp messaging, and third-party webhooks.' },
      { title: 'Cloud-Ready Database Design', description: 'Normalized relational and document data modeling built for data integrity, audit trails, and fast querying.' },
      { title: 'Ongoing Maintenance & Evolution', description: 'Structured release pipelines, monitoring readiness, and continuous feature iteration as your business expands.' },
    ],
    benefits: [
      'Full ownership of bespoke workflows and user experience',
      'Role-based security and clean auditability across departments',
      'Reduced operational friction through tailored automation',
      'Clean, maintainable codebase engineered for future expansion',
    ],
    methodologyStack: ['TypeScript', 'React & MERN Stack', 'Node.js & Express', 'MongoDB & Firestore', 'REST APIs', 'Cloud Deployment'],
    faqs: [
      {
        question: 'How do you approach a custom software build from scratch?',
        answer: 'We start with a Discovery phase to map every user role, operational bottleneck, and integration point before designing wireframes, database schemas, and modular milestones.',
      },
      {
        question: 'Can you integrate with our existing billing, CRM, or accounting tools?',
        answer: 'Yes. We build clean API bridges and automated synchronization pipelines so new custom platforms communicate reliably with your current tools.',
      },
      {
        question: 'Do you provide post-launch support and enhancements?',
        answer: 'Every engagement includes structured handover documentation and optional ongoing support retainers for updates, security patching, and new modules.',
      },
    ],
    seoTitle: 'Custom Software Development Company | PranaZakti Technology',
    seoDescription: 'Custom software development by PranaZakti Technology in Salem, Tamil Nadu. We design and engineer scalable web platforms, enterprise portals, and API integrations.',
  },
  {
    slug: 'mobile-app-development',
    route: '/services/mobile-app-development',
    division: 'Technology Solutions',
    title: 'Mobile App Development',
    shortTitle: 'Mobile App Development',
    tagline: 'Native Android & iOS builds, business applications, and educational mobile software.',
    heroDescription:
      'From consumer startups and educational apps to enterprise field operations, we craft responsive Android and iOS experiences with clean ergonomics and seamless cloud sync.',
    introHeading: 'Mobile Experiences Designed Around Real-World Usage',
    introBody:
      'Whether your users are students learning on an educational app, patients booking appointments, or teams managing inventory on the move, mobile software demands zero-lag responsiveness. We build native and cross-platform Android and iOS apps engineered for everyday engagement.',
    image: GENERATED_ASSETS.serviceMobileApps,
    imageAlt: 'Android and iOS mobile application interfaces with cloud synchronization',
    portfolioCategory: 'Mobile Applications',
    problemsSolved: [
      { title: 'Clunky Mobile Web Workarounds', detail: 'Replace cramped desktop web views with thumb-friendly native Android and iOS interactions, push alerts, and smooth gestures.' },
      { title: 'Multi-Platform Maintenance Cost', detail: 'Deliver cohesive Android and iOS releases from unified modern architectures without doubling engineering overhead.' },
      { title: 'Real-Time Sync Gaps', detail: 'Keep customer bookings, educational lessons, and team dashboards synchronized across mobile and web portals.' },
    ],
    capabilities: [
      { title: 'Android & iOS Development', description: 'Native and cross-platform mobile applications engineered for reliability across Android smartphones and Apple iOS devices.' },
      { title: 'Custom Business & Educational Apps', description: 'Purpose-built applications for commerce, service bookings, institutional learning, and field operations.' },
      { title: 'Secure Authentication & Profiles', description: 'Verified user accounts, role permissions, and encrypted session handling.' },
      { title: 'App Store & Play Store Readiness', description: 'Complete release preparation including store compliance assets, metadata, and staged rollouts.' },
    ],
    benefits: [
      'Consistent performance across diverse Android and iOS screen sizes',
      'Direct user engagement via push notifications and fast mobile flows',
      'Unified backend shared cleanly with your web administration portal',
      'Accessible, touch-calibrated user interfaces',
    ],
    methodologyStack: ['Android Development', 'iOS Development', 'React Native', 'Educational Apps', 'Cloud APIs', 'Play Store & App Store'],
    faqs: [
      {
        question: 'Do you build for both Android and iOS simultaneously?',
        answer: 'Yes. Depending on your performance and hardware requirements, we recommend either a unified cross-platform codebase or native modules so both Android and iOS launch smoothly.',
      },
      {
        question: 'Can the mobile app share data with a web admin panel?',
        answer: 'Absolutely. We architect a single unified backend so administrators manage orders, users, and content from the web while customers interact via mobile.',
      },
    ],
    seoTitle: 'Mobile App Development — Android & iOS | PranaZakti Technology',
    seoDescription: 'Android, iOS, custom business, and educational mobile application development by PranaZakti Technology.',
  },
  {
    slug: 'website-development',
    route: '/services/website-development',
    division: 'Technology Solutions',
    title: 'Website Development',
    shortTitle: 'Website Development',
    tagline: 'MERN stack platforms, business websites, e-commerce storefronts, and WordPress systems.',
    heroDescription:
      'We engineer fast, search-ready websites using HTML5, CSS3, JavaScript, React, MERN Stack (MongoDB, Express, React, Node.js), and WordPress to convert visitors into enquiries.',
    introHeading: 'Digital Flagships Built for Brand Authority and Conversion',
    introBody:
      'Your website is often the first proof of your company’s standards. We build custom business websites, full-stack MERN web applications, e-commerce storefronts, and editorial WordPress platforms—combining custom art direction, interactive motion, and technical SEO from day one.',
    image: GENERATED_ASSETS.aboutWorkspace,
    imageAlt: 'Architectural digital flagship design at PranaZakti Technology',
    portfolioCategory: 'Web Development',
    problemsSolved: [
      { title: 'Generic Template Sameness', detail: 'Stand apart from competitors using bespoke visual systems, interactive storytelling, and intentional typography.' },
      { title: 'Poor Mobile Usability & Speed', detail: 'Eliminate layout shifts, bloated scripts, and slow page loads with lean, responsive engineering.' },
      { title: 'Low Visitor-to-Enquiry Conversion', detail: 'Guide visitors cleanly from clear positioning to validated enquiry, WhatsApp, and consultation capture.' },
    ],
    capabilities: [
      { title: 'React & MERN Stack Web Applications', description: 'Full-stack MongoDB, Express, React, and Node.js platforms built for complex business logic and multi-user dashboards.' },
      { title: 'Business & E-Commerce Websites', description: 'High-converting corporate websites, product catalogs, appointment booking, and payment-ready storefronts.' },
      { title: 'WordPress & Custom CMS Systems', description: 'Clean editorial CMS portals enabling your team to update portfolio items, articles, and SEO metadata without code edits.' },
      { title: 'Technical SEO Architecture', description: 'Clean URLs, structured Schema.org data, XML sitemaps, OpenGraph cards, and semantic HTML5 built in.' },
    ],
    benefits: [
      'International-grade design tailored exclusively to your brand identity',
      'Fast Core Web Vitals and responsive desktop-to-mobile ergonomics',
      'Validated lead capture with spam protection and WhatsApp/CRM readiness',
      'Editable content structures for effortless ongoing updates',
    ],
    methodologyStack: ['HTML5 & CSS3', 'JavaScript & TypeScript', 'MERN Stack (MongoDB, Express, React, Node.js)', 'WordPress', 'Three.js / WebGL', 'Technical SEO'],
    faqs: [
      {
        question: 'Will we be able to update text, portfolio items, and pages ourselves?',
        answer: 'Yes. We build clean admin panels and WordPress/CMS workflows so your team can publish new projects, articles, and service updates securely.',
      },
      {
        question: 'Do you develop both custom MERN web apps and WordPress websites?',
        answer: 'Yes. We recommend React/MERN architectures for custom interactive web applications and WordPress or headless CMS setups for editorial sites.',
      },
    ],
    seoTitle: 'Website Design & MERN Stack Development | PranaZakti Technology',
    seoDescription: 'Custom business websites, e-commerce platforms, WordPress, and React/MERN stack web development by PranaZakti Technology.',
  },
  {
    slug: 'ai-automation',
    route: '/services/ai-automation',
    division: 'Technology Solutions',
    title: 'AI & Automation',
    shortTitle: 'AI & Automation',
    tagline: 'Practical artificial intelligence workflows that streamline decisions and operations.',
    heroDescription:
      'We integrate intelligent document processing, smart customer assistance, predictive analytics, and automated operational workflows directly into your business software.',
    introHeading: 'Applied Intelligence Integrated Into Real Business Workflows',
    introBody:
      'Artificial intelligence delivers real value when embedded cleanly into daily operations—not bolted on as a gimmick. PranaZakti Technology builds secure, human-supervised AI systems that summarize records, route customer enquiries, automate repetitive administration, and surface actionable operational insights.',
    image: GENERATED_ASSETS.serviceAiAutomation,
    imageAlt: 'AI automation orchestration nodes and intelligent workflow systems',
    portfolioCategory: 'AI Projects',
    problemsSolved: [
      { title: 'Manual Data Entry & Document Triage', detail: 'Automate extraction, classification, and routing across invoices, forms, and customer support tickets.' },
      { title: 'Slow Response Times', detail: 'Equip teams with intelligent drafting, semantic knowledge retrieval, and structured intake triage.' },
      { title: 'Disconnected Operational Data', detail: 'Unify logs, bookings, and sales signals into clear AI-assisted summaries and anomaly alerts.' },
    ],
    capabilities: [
      { title: 'Intelligent Workflow Automation', description: 'Event-driven pipelines connecting forms, databases, notifications, and AI classification models.' },
      { title: 'Domain Knowledge Assistants', description: 'Private, permission-aware internal search and Q&A tools grounded strictly in your verified company documents.' },
      { title: 'Document & Intake Processing', description: 'Structured parsing of PDFs, schedules, and customer submissions with human review gates.' },
      { title: 'AI-Enhanced Product Features', description: 'Custom generative text, media, and recommendation capabilities safely proxied through server-side APIs.' },
    ],
    benefits: [
      'Server-side API key security with strict access and rate controls',
      'Human-in-the-loop verification for sensitive business decisions',
      'Reduced repetitive manual workload across operations and support',
      'Custom-scoped models aligned with your exact domain terminology',
    ],
    methodologyStack: ['Gemini API', 'Server-Side Node.js Proxies', 'Structured Output Schemas', 'Workflow Pipelines', 'Role-Based Access Control'],
    faqs: [
      {
        question: 'How do you keep company data secure when using AI?',
        answer: 'All AI calls are routed through authenticated server-side endpoints with strict payload validation, zero client-exposed API keys, and clear human review controls.',
      },
      {
        question: 'Can AI automation connect to our existing ERP or CRM?',
        answer: 'Yes. We design structured connectors that pass validated outputs directly into your existing database tables or management dashboards.',
      },
    ],
    seoTitle: 'AI & Workflow Automation Solutions | PranaZakti Technology',
    seoDescription: 'Intelligent AI automation, document processing, and custom AI integrations built by PranaZakti Technology.',
  },
  {
    slug: 'healthcare-solutions',
    route: '/services/healthcare-solutions',
    division: 'Technology Solutions',
    title: 'Healthcare Solutions',
    shortTitle: 'Healthcare Software',
    tagline: 'Intelligent clinical and administrative software for modern hospitals and clinics.',
    heroDescription:
      'Streamline patient registration, appointment scheduling, doctor rosters, billing, and clinical reporting inside one dependable, role-secured platform.',
    introHeading: 'Designed for Clarity, Precision, and Care Coordination',
    introBody:
      'Healthcare teams cannot afford confusing interfaces or fragmented patient records. PranaZakti Technology builds dedicated Hospital Management Systems (HMS), clinic portals, and patient-facing mobile tools that simplify administration so medical staff can focus on patient care.',
    image: GENERATED_ASSETS.showcaseHealthcareErp,
    imageAlt: 'Healthcare software interface showing clinical appointment scheduling and patient administration',
    portfolioCategory: 'Healthcare Software',
    problemsSolved: [
      { title: 'Queue Bottlenecks & Scheduling Conflicts', detail: 'Coordinate multi-department doctor availability, slot bookings, and walk-in registrations in real time.' },
      { title: 'Paperwork & Billing Discrepancies', detail: 'Connect consultation logs, diagnostics, pharmacy items, and itemized invoicing in one ledger.' },
      { title: 'Fragmented Patient Records', detail: 'Maintain organized patient histories, visit summaries, and role-restricted clinical notes.' },
    ],
    capabilities: [
      { title: 'Hospital Management Systems (HMS)', description: 'End-to-end OPD/IPD administration, ward tracking, and multi-department coordination.' },
      { title: 'Appointment Management', description: 'Online booking portals, doctor calendar controls, automated reminders, and queue status boards.' },
      { title: 'Patient Registration & Profiles', description: 'Fast front-desk intake, digital patient records, and visit history lookup.' },
      { title: 'Doctor Management & Rosters', description: 'Shift scheduling, specialization directories, consultation tracking, and department assignments.' },
      { title: 'Billing and Administration', description: 'Transparent service tariffs, itemized invoices, payment reconciliation, and insurance-ready summaries.' },
      { title: 'Reports and Analytics', description: 'Operational dashboards covering daily footfall, department utilization, and revenue clarity.' },
    ],
    benefits: [
      'Faster front-desk patient check-in and reduced waiting room friction',
      'Strict role separation between reception, doctors, billing, and administrators',
      'Unified view of appointments, treatments, and billing statements',
      'Adaptable modules for single clinics, diagnostic centers, and multi-specialty hospitals',
    ],
    methodologyStack: ['Role-Based Clinical Access', 'Real-Time Scheduling Engine', 'Secure Cloud Databases', 'Patient Web & Mobile Portals', 'Audit-Ready Billing Ledgers'],
    faqs: [
      {
        question: 'Can the Hospital Management System be customized for our specific departments?',
        answer: 'Yes. Every clinic and hospital has unique workflows; we tailor consultation templates, billing categories, lab workflows, and user roles to match your facility.',
      },
      {
        question: 'Do you also build patient-facing appointment booking apps?',
        answer: 'Yes. We can pair your internal HMS dashboard with a branded web portal and mobile app for patient bookings and report access.',
      },
    ],
    seoTitle: 'Healthcare Software & Hospital Management Systems | PranaZakti Technology',
    seoDescription: 'Custom Hospital Management Systems, appointment booking, patient registration, doctor management, and clinical billing software by PranaZakti Technology.',
  },
  {
    slug: 'erp-business-management',
    route: '/services/erp-business-management',
    division: 'Technology Solutions',
    title: 'ERP & Business Management',
    shortTitle: 'ERP & Business Management',
    tagline: 'Unified operational control across inventory, billing, teams, and workflows.',
    heroDescription:
      'Replace disconnected spreadsheets with custom ERP and business management software engineered around your exact inventory, procurement, finance, and reporting structure.',
    introHeading: 'Operational Visibility From Inventory Floor to Executive Desk',
    introBody:
      'As retail, manufacturing, and multi-branch businesses grow, off-the-shelf software often introduces clunky workarounds. PranaZakti Technology builds modular ERP platforms that unify stock movements, billing, purchase orders, staff permissions, and automated workflow approvals in one coherent interface.',
    image: GENERATED_ASSETS.serviceErpWarehouse,
    imageAlt: 'Enterprise ERP operations and inventory telemetry workstation',
    portfolioCategory: 'ERP Solutions',
    problemsSolved: [
      { title: 'Blind Inventory & Stockouts', detail: 'Track multi-location stock levels, low-inventory thresholds, supplier dispatches, and batch movements live.' },
      { title: 'Manual Billing & Reconciliation Errors', detail: 'Automate tax calculations, invoice generation, credit notes, and payment tracking.' },
      { title: 'Lack of Cross-Department Visibility', detail: 'Give leadership real-time operational summaries across sales, procurement, and fulfillment.' },
    ],
    capabilities: [
      { title: 'Modular ERP Systems', description: 'Tailored modules for procurement, production tracking, vendor management, and multi-branch oversight.' },
      { title: 'Inventory Management', description: 'SKU catalogs, warehouse stock transfers, reorder alerts, and barcode/QR workflow support.' },
      { title: 'Billing & Invoicing Solutions', description: 'Fast itemized billing, recurring invoices, tax-ready exports, and receivable tracking.' },
      { title: 'Workflow Automation', description: 'Automated approval chains, role-based task assignments, and status notifications.' },
    ],
    benefits: [
      'Zero unused bloat—every screen serves your real operational processes',
      'Accurate real-time inventory and billing alignment',
      'Granular role permissions for staff, branch managers, and executives',
      'Exportable reports ready for accounting and compliance review',
    ],
    methodologyStack: ['Modular TypeScript Architecture', 'Relational Data Integrity', 'Role-Based Access Control', 'Automated Reporting Engines', 'Accounting Bridges'],
    faqs: [
      {
        question: 'How is a custom ERP better than generic SaaS software?',
        answer: 'Custom ERP eliminates per-seat license bloat and rigid workflows, molding directly around your pricing rules, inventory units, approvals, and branch structure.',
      },
      {
        question: 'Can we start with Inventory & Billing and add more modules later?',
        answer: 'Yes. We design modular architectures so you can launch core modules quickly and phase in HR, CRM, or manufacturing tracking over time.',
      },
    ],
    seoTitle: 'ERP & Business Management Software | PranaZakti Technology',
    seoDescription: 'Custom ERP systems, inventory management, billing solutions, and workflow automation software engineered by PranaZakti Technology.',
  },
  {
    slug: 'ai-creative-studio',
    route: '/creative-studio',
    division: 'AI Creative Studio',
    title: 'AI Creative Studio',
    shortTitle: 'AI Creative Studio',
    tagline: 'AI video, 3D & cartoon production, 4K film, aerial drone & original digital media.',
    heroDescription:
      'PranaZakti AI Creative Studio unites 4K cinema direction, aerial drone cinematography, generative AI video & cartoon production, 3D animation, and graphic branding.',
    introHeading: 'A New Standard of Commercial & Visual Production',
    introBody:
      'Modern audiences scroll past generic stock ads in a fraction of a second. Our AI Creative Studio pairs creative directors, cinematographers, drone operators, and 3D artists with generative AI pipelines—also powering our original channels @pranazaktitechnogang and Salem Prime.',
    image: GENERATED_ASSETS.divisionCreativeStudio,
    imageAlt: 'PranaZakti AI Creative Studio virtual production film stage',
    portfolioCategory: 'AI Advertisements',
    problemsSolved: [
      { title: 'Prohibitive Traditional Shoot Logistics', detail: 'Combine live 4K cinematography and drone shots with AI-assisted environments and 3D product rendering.' },
      { title: 'Slow Creative Turnaround for Campaigns', detail: 'Produce multi-format brand films, cartoon narratives, and social ad variations ready for web and Reels.' },
      { title: 'Forgettable Brand Visuals', detail: 'Replace generic templates with cohesive graphic identity, brochures, pitch decks, and cinema pacing.' },
    ],
    capabilities: [
      { title: 'AI Video, 3D & Cartoon Production', description: 'Generative AI cinema pipelines, 3D spatial animation, and original cartoon storytelling.' },
      { title: 'AI-Based Advertisements', description: 'Conversion-focused commercial spots crafted for product launches, YouTube, and Meta Reels.' },
      { title: '4K Corporate Films & Aerial Drone', description: 'Cinema-rigged shoots, corporate documentaries, promotional reels, and stabilized drone cinematography.' },
      { title: 'Graphic Design & Corporate Branding', description: 'Logo design, brand identity systems, social creatives, brochures, flyers, and pitch decks.' },
    ],
    benefits: [
      'Cinematic visual quality guided by human creative direction',
      'Cohesive storytelling aligned with your technology and brand positioning',
      'Deliverables formatted for 16:9 widescreen, 1:1, and 9:16 vertical Reels',
      'Original media experience backed by @pranazaktitechnogang and Salem Prime',
    ],
    methodologyStack: ['Generative AI Pipelines', '4K Cinema Production', 'Aerial Drone Cinematography', '3D & Cartoon Animation', 'Brand Identity & Print'],
    faqs: [
      {
        question: 'Does AI Creative Studio replace human creative direction?',
        answer: 'Never. Human creative directors, scriptwriters, cinematographers, 3D artists, and editors guide every frame—using AI tools to expand visual possibility and production agility.',
      },
      {
        question: 'Can you deliver both widescreen brand films and vertical social reels from one shoot?',
        answer: 'Yes. We master deliverables across 16:9, 1:1, and 9:16 formats so your campaign launches cohesively across websites, YouTube, Instagram Reels, and Facebook.',
      },
    ],
    seoTitle: 'AI Creative Studio — AI Video, 4K Film, Drone & 3D | PranaZakti Technology',
    seoDescription: 'PranaZakti AI Creative Studio produces AI videos, cartoon animation, AI advertisements, 4K corporate films, aerial drone videography, and branding.',
  },
  {
    slug: 'ai-video-creation',
    route: '/creative-studio/ai-video-creation',
    division: 'AI Creative Studio',
    title: 'AI Video Creation',
    shortTitle: 'AI Video Creation',
    tagline: 'Cinematic AI-powered video & cartoon production from concept script to final master.',
    heroDescription:
      'Transform product concepts, brand stories, and campaign ideas into visually arresting videos using AI-accelerated storyboarding, cartoon animation, editing, and sound design.',
    introHeading: 'Rapid Visual Storytelling Without Compromising Polish',
    introBody:
      'From futuristic product explainers to original cartoon narratives and atmospheric brand anthems, AI Video Creation enables businesses to visualize ambitious worlds without multi-month location bottlenecks. Every sequence is directed, curated, color-graded, and edited by our creative team.',
    image: GENERATED_ASSETS.showcaseCreative3dFilm,
    imageAlt: 'Cinema lens and sculpted 3D form representing AI video creation',
    portfolioCategory: 'AI Projects',
    problemsSolved: [
      { title: 'Expensive Concept Visualization', detail: 'Bring abstract technology, architecture, cartoon stories, and future-state scenarios to life visually.' },
      { title: 'Static Product Presentations', detail: 'Turn flat brochures and slide decks into captivating motion narratives.' },
      { title: 'Content Velocity Bottlenecks', detail: 'Scale consistent visual storytelling across launches, Reels, and YouTube channels.' },
    ],
    capabilities: [
      { title: 'Concept Scripting & Storyboarding', description: 'Narrative structure, pacing boards, and visual style frames tailored to your audience.' },
      { title: 'Generative Video & Cartoon Production', description: 'Controlled AI video synthesis and original character animation refined through editorial oversight.' },
      { title: 'Voiceover, Sound Design & Scoring', description: 'Broadcast-clean audio mixing, narration, and atmospheric soundscapes.' },
      { title: 'Multi-Ratio Mastering', description: 'Clean exports calibrated for landing pages, YouTube, Instagram Reels, and LinkedIn.' },
    ],
    benefits: [
      'Unlock visual concepts previously reserved for massive studio budgets',
      'Consistent brand palette and typographic motion graphics',
      'Fast iteration cycles from storyboard approval to final render',
      'Ready-to-deploy assets for web and paid media campaigns',
    ],
    methodologyStack: ['Generative Video Workflows', 'Cartoon Production', 'Editorial Storyboarding', 'Compositing & Cleanup', 'Sound Mixing'],
    faqs: [
      {
        question: 'How do you ensure AI-generated videos look cohesive and brand-safe?',
        answer: 'We combine strict style-frame locking, manual compositing, custom typography, and professional color grading so every frame matches your brand standards.',
      },
    ],
    seoTitle: 'AI Video & Cartoon Production Services | PranaZakti Technology',
    seoDescription: 'Professional AI video creation and cartoon production services by PranaZakti Technology for brand storytelling and digital campaigns.',
  },
  {
    slug: 'ai-advertising',
    route: '/creative-studio/ai-advertising',
    division: 'AI Creative Studio',
    title: 'AI-Based Advertising',
    shortTitle: 'AI-Based Advertising',
    tagline: 'High-converting commercial creatives crafted with AI speed and agency craft.',
    heroDescription:
      'Stand out in crowded ad auctions with scroll-stopping commercial hooks, dynamic product visuals, and multi-variant ad creatives engineered for Meta, Google, and YouTube.',
    introHeading: 'Commercial Creatives Engineered for Modern Ad Auctions',
    introBody:
      'In paid digital media, creative quality is the primary lever for acquisition cost. PranaZakti Technology’s AI-Based Advertising practice combines performance marketing strategy with AI visual production—giving brands crisp commercial spots and testable creative hooks built to convert.',
    image: GENERATED_ASSETS.divisionCreativeStudio,
    imageAlt: 'AI-based advertising studio production stage',
    portfolioCategory: 'AI Advertisements',
    problemsSolved: [
      { title: 'Ad Creative Fatigue', detail: 'Refresh campaigns quickly with modular hooks, visual angles, and platform-native formats.' },
      { title: 'Low Click-Through & Recall', detail: 'Replace generic static banners with kinetic product showcases and sharp value-driven messaging.' },
      { title: 'Disconnected Creative & Media Buying', detail: 'Align every ad frame directly with your Google Ads and Meta Ads funnel objectives.' },
    ],
    capabilities: [
      { title: 'Performance Ad Concepts', description: 'Hook-driven scripts built around customer pain points and clear calls to action.' },
      { title: 'AI-Enhanced Commercial Visuals', description: 'Studio-lit product staging, dynamic environment shifts, and eye-catching motion cuts.' },
      { title: 'A/B Creative Variations', description: 'Multiple opening hooks, aspect ratios, and caption treatments for structured split testing.' },
      { title: 'Direct Funnel Integration', description: 'Seamless handoff to our Digital Growth team for targeted Google and Meta deployment.' },
    ],
    benefits: [
      'Stronger thumb-stop attention in competitive social feeds',
      'Faster creative testing cycles across audience segments',
      'Unified messaging from ad impression to landing page',
      'Studio polish accessible for startups and enterprise brands alike',
    ],
    methodologyStack: ['Hook Scripting', 'AI Commercial Visuals', 'Motion Typography', 'Multi-Format Ad Mastering', 'Performance Funnel Alignment'],
    faqs: [
      {
        question: 'Can you both produce the AI ads and manage the ad campaigns?',
        answer: 'Yes. Our AI Creative Studio and Digital Growth division work hand in hand to produce the creatives, launch campaigns, and iterate based on real conversion data.',
      },
    ],
    seoTitle: 'AI-Based Advertising & Ad Production | PranaZakti Technology',
    seoDescription: 'AI-based advertisement creation for Meta Ads, YouTube, and digital campaigns by PranaZakti Technology.',
  },
  {
    slug: 'film-production',
    route: '/creative-studio/film-production',
    division: 'AI Creative Studio',
    title: 'Film Making & Production',
    shortTitle: 'Film & 4K Production',
    tagline: '4K corporate films, commercial shoots, promotional reels, and aerial drone videography.',
    heroDescription:
      'From pre-production scripting and cinema-rigged studio shoots to aerial drone cinematography and 4K post-production, we film stories built to command attention.',
    introHeading: 'Cinema-Grade Storytelling for Brands, Products, and Institutions',
    introBody:
      'Nothing builds emotional credibility like well-directed live-action cinema. Whether documenting a manufacturing facility, filming a healthcare institution, capturing stabilized aerial drone footage, or directing a flagship product commercial, our production team brings disciplined cinematography and 4K finishing to every shoot.',
    image: GENERATED_ASSETS.serviceDroneCinema,
    imageAlt: '4K cinema camera rig and aerial cinematography drone on virtual production stage',
    portfolioCategory: 'Films and Commercials',
    problemsSolved: [
      { title: 'Understated Brand Presence', detail: 'Showcase the true scale, craftsmanship, and people behind your organization in crisp 4K cinema.' },
      { title: 'Inconsistent Visual Production', detail: 'Unify scripting, aerial drone filming, audio, and 4K post-production under one cohesive creative direction.' },
    ],
    capabilities: [
      { title: '4K Corporate Films & Commercials', description: 'Executive interviews, facility walkthroughs, and commercial advertisements crafted in 4K.' },
      { title: 'Aerial Drone Cinematography', description: 'Stabilized aerial filming for industrial campuses, real estate, events, and brand documentaries.' },
      { title: 'Promotional Reels & Short Films', description: 'High-impact short-form reels, creator programming, and serialized digital narratives.' },
      { title: 'Post-Production & Finishing', description: 'Editorial cutting, color grading, sound design, and motion title integration.' },
    ],
    benefits: [
      'Authentic human storytelling that builds lasting institutional trust',
      '4K broadcast-grade visual and audio finishing',
      'Hybrid capability to blend live drone/camera footage with 3D and AI VFX',
      'Versatile masters for events, websites, YouTube, and Instagram Reels',
    ],
    methodologyStack: ['Script & Storyboard', '4K Cinema Rig', 'Aerial Drone Videography', 'Color Grading', 'Sound Design'],
    faqs: [
      {
        question: 'Do you handle aerial drone cinematography and on-location shoots?',
        answer: 'Yes. We provide end-to-end on-location filming, studio shoots, and stabilized aerial drone videography across Tamil Nadu and beyond.',
      },
    ],
    seoTitle: '4K Film Making, Corporate Video & Drone Production | PranaZakti Technology',
    seoDescription: '4K corporate films, commercial advertisements, promotional reels, and aerial drone cinematography by PranaZakti Technology.',
  },
  {
    slug: '3d-animation',
    route: '/creative-studio/3d-animation',
    division: 'AI Creative Studio',
    title: '3D Animation',
    shortTitle: '3D Animation',
    tagline: 'Architectural visualization, 3D product renders, cartoon animation, and motion graphics.',
    heroDescription:
      'Reveal internal mechanics, visualize architectural spaces before construction, and showcase products from impossible camera angles with photorealistic 3D animation.',
    introHeading: 'Spatial Precision and Sculptural Motion Design',
    introBody:
      '3D animation empowers businesses to show what cameras alone cannot capture—exploded hardware assemblies, medical device mechanisms, architectural walkthroughs, cartoon narratives, and abstract digital environments. Every surface, material, and light source is calibrated for crisp realism.',
    image: GENERATED_ASSETS.showcaseCreative3dFilm,
    imageAlt: 'Brushed metallic 3D geometric sculpture and optical cinema lens',
    portfolioCategory: '3D Animations',
    problemsSolved: [
      { title: 'Complex Products Hard to Explain', detail: 'Demonstrate internal components, software workflows, or medical mechanisms with crystal-clear exploded 3D views.' },
      { title: 'Pre-Launch Visualization Needs', detail: 'Market hardware, real estate, or industrial designs before physical prototypes or buildings are finalized.' },
    ],
    capabilities: [
      { title: '3D Product Visualization & Exploded Views', description: 'High-precision modeling, PBR materials, and studio lighting for hardware and consumer goods.' },
      { title: 'Motion Graphics & Brand Systems', description: 'Kinetic typography, interface animations, and geometric brand bumpers.' },
      { title: 'Architectural & Spatial Walkthroughs', description: 'Photorealistic exterior and interior flythroughs with natural daylighting and atmospheric depth.' },
      { title: 'Interactive Web 3D (Three.js)', description: 'Real-time WebGL product viewers and hero scenes running smoothly directly inside browsers.' },
    ],
    benefits: [
      'Absolute control over lighting, camera choreography, and material finishes',
      'Reusable 3D assets across video commercials, print, and interactive web',
      'Clear communication of technical and engineering superiority',
    ],
    methodologyStack: ['3D Modeling & Sculpting', 'PBR Materials & Shaders', 'Motion Graphics', 'Compositing', 'Real-Time WebGL / Three.js'],
    faqs: [
      {
        question: 'Can you work from our CAD files or product blueprints?',
        answer: 'Yes. We can adapt industrial CAD models or build clean custom 3D meshes from reference drawings and photography.',
      },
    ],
    seoTitle: '3D Animation & Motion Graphics Services | PranaZakti Technology',
    seoDescription: '3D product visualization, architectural 3D animation, motion graphics, and interactive WebGL experiences by PranaZakti Technology.',
  },
  {
    slug: 'digital-marketing',
    route: '/services/digital-marketing',
    division: 'Digital Growth',
    title: 'Digital Marketing',
    shortTitle: 'Digital Marketing',
    tagline: 'Full-funnel acquisition, social media management, and corporate graphic branding.',
    heroDescription:
      'We build cohesive digital growth engines combining social media management, Meta and Google advertising, technical SEO, and graphic design & corporate brand identity.',
    introHeading: 'Growth Systems Built Around Qualified Enquiries, Not Vanity Impressions',
    introBody:
      'Isolated marketing tactics rarely compound. PranaZakti Technology integrates social media management, YouTube channel curation, Instagram Reels strategy, graphic branding, SEO, Google Ads, and Meta advertising into one measurable growth system.',
    image: GENERATED_ASSETS.divisionDigitalGrowth,
    imageAlt: 'Digital marketing team reviewing multi-channel growth metrics',
    portfolioCategory: 'Digital Marketing',
    problemsSolved: [
      { title: 'Disconnected Agencies & Siloed Channels', detail: 'Align search, paid ads, creative design, social calendars, and landing pages under one unified strategy.' },
      { title: 'Traffic Without Conversions', detail: 'Optimize landing page clarity, offer positioning, and enquiry flows to turn clicks into conversations.' },
    ],
    capabilities: [
      { title: 'Social Media Management & Reels Strategy', description: 'Monthly content planning, Instagram Reels strategy, YouTube channel curation, and multi-platform publishing.' },
      { title: 'Graphic Design & Corporate Branding', description: 'Logo design, brand identity systems, social creatives, brochures, flyers, and corporate presentations.' },
      { title: 'Lead Generation Funnels', description: 'Dedicated landing pages, validated enquiry forms, and WhatsApp/CRM capture flows.' },
      { title: 'Analytics & Attribution', description: 'Clean conversion tracking, GA4 event architecture, and transparent monthly performance reviews.' },
    ],
    benefits: [
      'Creative studio, branding, and performance marketing under one roof',
      'Clear focus on qualified leads and customer acquisition efficiency',
      'Privacy-conscious analytics and compliant tracking setups',
    ],
    methodologyStack: ['Social Media Management', 'Graphic Design & Branding', 'GA4 & Tag Management', 'Conversion Optimization', 'Landing Page Engineering'],
    faqs: [
      {
        question: 'Do you handle both monthly social media management and brand graphic design?',
        answer: 'Yes. From monthly editorial calendars, Reels, and YouTube management to corporate logos, brochures, and ad creatives, our team manages the complete visual and growth pipeline.',
      },
    ],
    seoTitle: 'Digital Marketing, Social Media & Branding | PranaZakti Technology',
    seoDescription: 'Full-funnel digital marketing, social media management, graphic design & branding, SEO, Google Ads, and Meta Ads by PranaZakti Technology.',
  },
  {
    slug: 'seo-services',
    route: '/services/seo-services',
    division: 'Digital Growth',
    title: 'SEO Services',
    shortTitle: 'SEO Services',
    tagline: 'Technical, on-page, and local SEO for durable organic search authority.',
    heroDescription:
      'Earn sustainable organic visibility across high-intent local and global search queries through clean site architecture, structured Schema.org data, and performance tuning.',
    introHeading: 'Search Engineering That Compounds Over Time',
    introBody:
      'Modern search engines reward genuine utility, technical speed, and topical clarity—not keyword stuffing. Our SEO specialists and web engineers work together to audit crawlability, implement structured data, optimize on-page and local SEO, and craft authoritative service pages.',
    image: GENERATED_ASSETS.serviceSeoSearch,
    imageAlt: 'Technical and local SEO ascending search visibility geometry',
    portfolioCategory: 'Digital Marketing',
    problemsSolved: [
      { title: 'Invisible Service Pages', detail: 'Structure clean URL hierarchies, internal linking, and intent-matched copy so buyers find your core services.' },
      { title: 'Technical Crawl & Speed Issues', detail: 'Resolve broken canonicals, duplicate metadata, slow assets, and missing sitemaps.' },
    ],
    capabilities: [
      { title: 'Technical SEO Audits & Fixes', description: 'Core Web Vitals optimization, XML sitemaps, robots.txt, canonical tags, and crawl architecture.' },
      { title: 'On-Page & Local SEO', description: 'Regional search optimization, service page structure, and Schema.org JSON-LD markup.' },
      { title: 'Intent-Driven Content Strategy', description: 'Original, non-repetitive landing pages and insights targeting real buyer searches.' },
      { title: 'Search Console & Conversion Readiness', description: 'Indexing hygiene and measurable conversion event alignment.' },
    ],
    benefits: [
      'Compounding organic traffic without paying for every single click',
      'Cleaner user experience and faster site performance',
      'Search Console readiness and transparent ranking/traffic reporting',
    ],
    methodologyStack: ['Google Search Console', 'Schema.org JSON-LD', 'On-Page & Local SEO', 'Core Web Vitals', 'Content Architecture'],
    faqs: [
      {
        question: 'Do you use safe, white-hat SEO practices?',
        answer: 'Strictly. We focus on technical excellence, helpful original content, clean information architecture, and genuine authority—never spammy shortcuts.',
      },
    ],
    seoTitle: 'Technical & Local SEO Services | PranaZakti Technology',
    seoDescription: 'White-hat technical SEO, on-page and local SEO, Schema.org structured data, and organic search strategy by PranaZakti Technology.',
  },
  {
    slug: 'google-ads',
    route: '/services/google-ads',
    division: 'Digital Growth',
    title: 'Google Ads',
    shortTitle: 'Google Ads',
    tagline: 'High-intent Search, Display, and YouTube campaigns engineered for ROI.',
    heroDescription:
      'Capture buyers at the exact moment they search for your solutions with tightly structured Google Search & Display campaigns, negative keyword hygiene, and conversion landing pages.',
    introHeading: 'Precision Intent Capture Across Search, Display, and YouTube',
    introBody:
      'Unoptimized Google Ads accounts burn budget on broad, irrelevant searches. PranaZakti Technology builds tightly segmented search and display campaigns, clean conversion tracking, compelling ad copy, and fast landing pages so your ad spend focuses strictly on commercial intent.',
    image: GENERATED_ASSETS.serviceSeoSearch,
    imageAlt: 'Google Ads intent trajectory and campaign analytics visualization',
    portfolioCategory: 'Digital Marketing',
    problemsSolved: [
      { title: 'Wasted Ad Spend on Irrelevant Queries', detail: 'Continuous search-term pruning, negative keyword lists, and exact/phrase match discipline.' },
      { title: 'Weak Landing Page Quality Scores', detail: 'Pair ad groups with fast, message-matched landing pages that lift Quality Score and conversion rate.' },
    ],
    capabilities: [
      { title: 'Google Search & Display Campaigns', description: 'Intent-segmented ad groups with tailored ad extensions and high-relevance copy.' },
      { title: 'YouTube & Video Campaigns', description: 'Pair AI Creative Studio video spots with targeted YouTube demand generation.' },
      { title: 'Conversion & Call Tracking', description: 'Verified form, WhatsApp, consultation, and phone conversion events tied directly to bidding.' },
      { title: 'Ongoing Bid & Budget Optimization', description: 'Disciplined weekly pacing, device/geo refinements, and transparent reporting.' },
    ],
    benefits: [
      'Immediate visibility for high-intent commercial searches',
      'Tighter budget control and lower wasted click volume',
      'Clear visibility into cost per qualified enquiry',
    ],
    methodologyStack: ['Google Search & Display', 'YouTube Ads', 'GA4 Conversion Tracking', 'Landing Page Matching', 'Keyword & Bid Governance'],
    faqs: [
      {
        question: 'Do we keep full ownership of our Google Ads account?',
        answer: 'Yes. Your ad account and historical campaign data always remain under your business ownership with full transparency.',
      },
    ],
    seoTitle: 'Google Ads Management Services | PranaZakti Technology',
    seoDescription: 'ROI-focused Google Search, Display, YouTube, and conversion-tracked campaign management by PranaZakti Technology.',
  },
  {
    slug: 'meta-ads',
    route: '/services/meta-ads',
    division: 'Digital Growth',
    title: 'Meta Ads',
    shortTitle: 'Meta Ads',
    tagline: 'Creative-led Facebook and Instagram advertising built to generate demand and leads.',
    heroDescription:
      'Combine thumb-stopping Reels and AI Creative Studio visuals with structured Facebook & Instagram lead campaigns, retargeting sequences, and privacy-compliant conversion tracking.',
    introHeading: 'Creative-First Paid Social That Turns Attention Into Pipeline',
    introBody:
      'On Instagram and Facebook, creative resonance determines campaign efficiency. Because PranaZakti Technology houses both an AI Creative Studio and a performance media team, we produce fresh video reels, run structured audience tests, and build retargeting funnels that convert cold audiences into enquiries.',
    image: GENERATED_ASSETS.serviceSocialBranding,
    imageAlt: 'Meta Ads creative studio desk and vertical Reels storyboard production',
    portfolioCategory: 'Digital Marketing',
    problemsSolved: [
      { title: 'Declining Return on Static Ads', detail: 'Continuously supply campaigns with studio-grade video reels, motion graphics, and fresh messaging angles.' },
      { title: 'Unqualified Lead Form Submissions', detail: 'Use smart landing page qualification and intent-filtering questions to prioritize serious prospects.' },
    ],
    capabilities: [
      { title: 'Facebook & Instagram Lead Campaigns', description: 'Prospecting, engagement, and warm retargeting campaigns across Instagram and Facebook.' },
      { title: 'In-House Ad Creative & Reels Production', description: 'Direct access to AI Video, 4K Reels, and high-contrast graphic ad suites.' },
      { title: 'Consent-Compliant Pixel & CAPI Readiness', description: 'Privacy-respecting conversion event setup aligned with modern browser standards.' },
      { title: 'Structured Creative Testing', description: 'Systematic testing of hooks, formats, and calls to action to isolate winning creatives.' },
    ],
    benefits: [
      'Seamless loop between creative production and paid media optimization',
      'Consistent brand aesthetic across Stories, Reels, and Feed placements',
      'Higher lead quality through tailored landing experiences',
    ],
    methodologyStack: ['Meta Ads Manager', 'Instagram Reels & Stories', 'Facebook Lead Campaigns', 'Retargeting Sequences', 'Creative Split Testing'],
    faqs: [
      {
        question: 'Do you create the videos and graphics for Meta Ads too?',
        answer: 'Yes. Our creative team produces custom video reels, AI commercial spots, and motion graphics specifically sized for Meta placements.',
      },
    ],
    seoTitle: 'Meta Ads (Facebook & Instagram) Management | PranaZakti Technology',
    seoDescription: 'Creative-led Meta Ads management for Facebook and Instagram lead generation and brand growth by PranaZakti Technology.',
  },
  {
    slug: 'social-media-management',
    route: '/services/social-media-management',
    division: 'Digital Growth',
    title: 'Social Media Management',
    shortTitle: 'Social Media Management',
    tagline: 'Editorial content calendars, Instagram Reels strategy, and YouTube channel growth.',
    heroDescription:
      'Consistent multi-platform brand storytelling uniting monthly content planning, Instagram Reels strategy, YouTube channel management, and audience engagement.',
    introHeading: 'Always-On Content Systems Proven Across Our Own Channels',
    introBody:
      'Behind @pranazaktitechnogang and @salemprime, PranaZakti Technology runs real regional digital publishing every week. We bring that exact production cadence, Reels pacing, and multi-platform distribution discipline to your brand accounts.',
    image: GENERATED_ASSETS.serviceSocialBranding,
    imageAlt: 'Social media management studio with vertical Reels storyboards and brand kit',
    portfolioCategory: 'Digital Marketing',
    problemsSolved: [
      { title: 'Sporadic Posting & Off-Brand Visuals', detail: 'Maintain a structured monthly content calendar with cohesive motion graphics and 4K short-form reels.' },
      { title: 'Low Organic Engagement on Reels & YouTube', detail: 'Craft hook-driven vertical video stories and episodic series tailored to regional and global audiences.' },
    ],
    capabilities: [
      { title: 'Monthly Content Planning', description: 'Editorial calendars balancing educational posts, product spotlights, reels, and community updates.' },
      { title: 'Instagram Reels & YouTube Management', description: 'End-to-end scripting, editing, thumbnail design, publishing, and channel optimization.' },
      { title: 'Multi-Platform Community Publishing', description: 'Coordinated rollouts across Instagram, YouTube, Facebook, and LinkedIn.' },
      { title: 'Audience Engagement & Growth Tracking', description: 'Consistent monthly analytics covering reach, watch time, and enquiry conversions.' },
    ],
    benefits: [
      'In-house 4K video, AI studio, and graphic designers backing every campaign',
      'Consistent brand voice backed by regional publishing experience',
      'Seamless synchronization with Meta Ads amplification',
    ],
    methodologyStack: ['Monthly Content Calendars', 'Instagram Reels Strategy', 'YouTube Channel Management', 'Audience Engagement', 'Multi-Platform Analytics'],
    faqs: [
      {
        question: 'Do you film and edit the Instagram Reels and YouTube videos?',
        answer: 'Yes. We handle concept scripting, 4K or AI production, editing, thumbnails, captions, and scheduled publishing.',
      },
    ],
    seoTitle: 'Social Media Management & Reels Strategy | PranaZakti Technology',
    seoDescription: 'Monthly content planning, Instagram Reels strategy, YouTube management, and multi-platform social publishing by PranaZakti Technology.',
  },
  {
    slug: 'graphic-design-branding',
    route: '/services/graphic-design-branding',
    division: 'Digital Growth',
    title: 'Graphic Design & Branding',
    shortTitle: 'Graphic Design & Branding',
    tagline: 'Logo design, corporate identity systems, brochures, flyers, and campaign visuals.',
    heroDescription:
      'Distinctive visual identities engineered across logotypes, corporate stationery, print brochures, executive pitch decks, and high-contrast digital creatives.',
    introHeading: 'Cohesive Visual Craft From Logotype to Print & Digital Campaigns',
    introBody:
      'Strong companies look unmistakable at every touchpoint. PranaZakti Technology designs corporate brand identities, brochures, flyers, pitch decks, and social advertisement systems built for durability across screen and print.',
    image: GENERATED_ASSETS.serviceSocialBranding,
    imageAlt: 'Graphic design studio with geometric brand identity monoliths and color swatches',
    portfolioCategory: 'Digital Marketing',
    problemsSolved: [
      { title: 'Fragmented Brand Collateral', detail: 'Unify your logo proportions, color palette, typography, and print templates into a single clear brand system.' },
      { title: 'Generic Marketing Flyers & Pitch Decks', detail: 'Elevate executive presentations, product brochures, and social ads with bespoke art direction.' },
    ],
    capabilities: [
      { title: 'Logo Design & Corporate Identity', description: 'Original brand emblems, logotypes, color palettes, and typographic guidelines.' },
      { title: 'Social Media Creatives & Ad Suites', description: 'Scroll-stopping static and carousel designs tailored for Instagram, Facebook, and Google Display.' },
      { title: 'Brochures, Flyers & Print Collateral', description: 'Print-ready catalogs, institutional brochures, event banners, and stationery.' },
      { title: 'Corporate Presentations & Pitch Decks', description: 'Structured investor decks, company profiles, and client proposal templates.' },
    ],
    benefits: [
      'Print-ready CMYK and crisp digital RGB deliverables',
      'Consistent visual identity across software UI, social media, and offline materials',
      'Clean vector source files for long-term scalability',
    ],
    methodologyStack: ['Brand Geometry & Logos', 'Identity Guidelines', 'Print Brochures & Flyers', 'Executive Pitch Decks', 'Social Campaign Creatives'],
    faqs: [
      {
        question: 'Do we receive editable vector logo files and print-ready assets?',
        answer: 'Yes. Every branding package includes scalable vector formats alongside web-optimized and print-ready exports.',
      },
    ],
    seoTitle: 'Graphic Design & Corporate Branding | PranaZakti Technology',
    seoDescription: 'Logo design, corporate identity systems, brochures, flyers, pitch decks, and social creatives by PranaZakti Technology.',
  },
];

export const SERVICE_BY_SLUG: Record<string, ServiceDefinition> = Object.fromEntries(
  SERVICE_DEFINITIONS.map((s) => [s.slug, s]),
);

export const DEVELOPMENT_PROCESS = [
  {
    step: '01',
    title: 'Discover',
    description:
      'Understand your business model, operational challenges, audience expectations, and technical or creative objectives.',
  },
  {
    step: '02',
    title: 'Design',
    description:
      'Develop system architecture, user journeys, visual art direction, and clear project blueprints before build begins.',
  },
  {
    step: '03',
    title: 'Develop',
    description:
      'Build software, AI workflows, 4K film/drone productions, and integrations with rigorous quality testing and iteration.',
  },
  {
    step: '04',
    title: 'Deploy & Grow',
    description:
      'Launch across platforms, support your team, monitor reliability, and continuously optimize for long-term growth.',
  },
];

export const INDUSTRIES_SERVED = [
  { name: 'Healthcare', detail: 'Hospitals, clinics, diagnostic centers, and digital patient platforms.' },
  { name: 'Education', detail: 'Academic institutions, educational mobile apps, and learning portals.' },
  { name: 'Retail', detail: 'Multi-branch POS, inventory synchronization, and omnichannel commerce.' },
  { name: 'Manufacturing', detail: 'Production ERP, supplier workflows, and industrial 3D visualization.' },
  { name: 'E-commerce', detail: 'High-conversion storefronts, AI product ads, and acquisition funnels.' },
  { name: 'Startups', detail: 'MVP engineering, mobile apps, and launch-ready brand storytelling.' },
  { name: 'Real Estate', detail: 'Aerial drone cinematography, architectural 3D walkthroughs, and lead portals.' },
  { name: 'Corporate Businesses', detail: 'Custom internal portals, branding identity, and 4K corporate films.' },
  { name: 'Media & Entertainment', detail: 'YouTube channels, web series, podcasts, AI video, and 3D animation.' },
];

export const WHY_CHOOSE_POINTS = [
  {
    title: 'Technology & Creative Synergy',
    description: 'Engineering, artificial intelligence, 4K film/drone production, and digital growth operate under one roof.',
  },
  {
    title: 'Customized Business Solutions',
    description: 'Every software platform and campaign is architected around your actual operational requirements.',
  },
  {
    title: 'AI-Powered Innovation',
    description: 'Practical generative AI and automation applied thoughtfully where it creates measurable speed and clarity.',
  },
  {
    title: 'Customer-Focused Development',
    description: 'Clear communication, transparent milestones, and interfaces built around the people who use them daily.',
  },
  {
    title: 'Modern Technology Stack',
    description: 'MERN Stack, TypeScript, React, WordPress, Android, iOS, and WebGL chosen for maintainability and speed.',
  },
  {
    title: 'Scalable Architecture',
    description: 'Modular codebases and database designs ready to support new features, locations, and growing traffic.',
  },
  {
    title: 'Creative Problem-Solving',
    description: 'Bridging complex engineering challenges and compelling visual communication without unnecessary friction.',
  },
  {
    title: 'Ongoing Technical Support',
    description: 'Dedicated post-launch guidance, maintenance, and continuous refinement as your organization evolves.',
  },
];

export interface CapabilityShowcaseItem {
  id: string;
  title: string;
  category: PortfolioCategory;
  summary: string;
  details: string;
  mediaType: 'image' | 'video';
  thumbnailUrl: string;
  projectUrl?: string;
  deliverables: string[];
}

export const STUDIO_CAPABILITY_SHOWCASES: CapabilityShowcaseItem[] = [
  {
    id: 'cap-salem-prime',
    title: 'Salem Prime — Regional Digital Media & Reels Network',
    category: 'Films and Commercials',
    summary:
      'Integrated regional media channel (PranaZakti Original Media) spanning Instagram Reels, Facebook community publishing, and serialized short-form video storytelling crafted in Salem.',
    details:
      'An original digital media production network created by PranaZakti Technology—combining 4K production, Reels strategy, and multi-platform community publishing across @salemprime and Salem Prime.',
    mediaType: 'video',
    thumbnailUrl: GENERATED_ASSETS.serviceSocialBranding,
    projectUrl: VERIFIED_COMPANY_INFO.instagramUrl,
    deliverables: ['4K Production', 'Reels Strategy', 'Multi-Platform Publishing', 'PranaZakti Original Media'],
  },
  {
    id: 'cap-mern-mobile',
    title: 'MERN Stack Web & Cross-Platform Mobile Architecture',
    category: 'Web Development',
    summary:
      'Full-stack business web platform paired with native Android and iOS client interfaces on a MongoDB, Express, React, and Node.js backend.',
    details:
      'Engineered to connect responsive business web portals with dedicated Android and iOS mobile experiences—featuring clean editorial UI, cloud APIs, and scalable data models.',
    mediaType: 'image',
    thumbnailUrl: GENERATED_ASSETS.serviceMobileApps,
    deliverables: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Android & iOS'],
  },
  {
    id: 'cap-4k-drone-reel',
    title: '4K Corporate & Aerial Drone Cinematography Reel',
    category: 'Films and Commercials',
    summary:
      'High-dynamic-range corporate documentary and stabilized aerial drone production showcasing industrial facilities, architectural sites, and brand stories.',
    details:
      'Produced by PranaZakti Technology’s film crew using 4K cinema rigs, stabilized aerial drones, and broadcast color grading—featured on @pranazaktitechnogang.',
    mediaType: 'video',
    thumbnailUrl: GENERATED_ASSETS.serviceDroneCinema,
    projectUrl: VERIFIED_COMPANY_INFO.youtubeUrl,
    deliverables: ['4K Cinema Rig', 'Aerial Drone', 'Color Grading', 'YouTube Production'],
  },
  {
    id: 'cap-hms-suite',
    title: 'Clinical Operations & HMS Architecture',
    category: 'Healthcare Software',
    summary: 'Unified hospital appointment scheduling, OPD/IPD intake, doctor roster coordination, and billing ledger blueprint.',
    details:
      'Designed by PranaZakti Technology to demonstrate end-to-end hospital workflow clarity: multi-department slot allocation, patient registration, consultation documentation, and itemized billing.',
    mediaType: 'image',
    thumbnailUrl: GENERATED_ASSETS.showcaseHealthcareErp,
    deliverables: ['Appointment Engine', 'Patient Portal', 'Doctor Roster View', 'Billing Ledger'],
  },
  {
    id: 'cap-ai-3d-suite',
    title: 'Generative AI, 3D & Cartoon Narrative Suite',
    category: '3D Animations',
    summary:
      'Experimental 3D motion architecture, cartoon storyboarding, and AI-assisted narrative production uniting spatial lighting and synthetic cinema pipelines.',
    details:
      'Produced inside the PranaZakti AI Creative Studio to showcase rapid commercial visualization, 3D animation, cartoon production, and multi-aspect campaign mastering.',
    mediaType: 'video',
    thumbnailUrl: GENERATED_ASSETS.showcaseCreative3dFilm,
    deliverables: ['Generative AI Video', '3D Animation', 'Cartoon Production', 'Narrative Direction'],
  },
  {
    id: 'cap-branding-identity',
    title: 'Editorial Corporate Brand Identity System',
    category: 'Digital Marketing',
    summary:
      'Cohesive visual identity guidelines covering custom logotype geometry, print stationery, brochures, corporate pitch decks, and digital ad templates.',
    details:
      'Comprehensive Graphic Design & Branding system uniting corporate identity marks, print brochures and flyers, social media campaign creatives, and conversion funnels.',
    mediaType: 'image',
    thumbnailUrl: GENERATED_ASSETS.divisionDigitalGrowth,
    deliverables: ['Brand Identity', 'Print Collateral', 'Brochures & Pitch Decks', 'Social Ad Creatives'],
  },
];
