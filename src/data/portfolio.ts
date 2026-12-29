/**
 * Central portfolio data for Avinash Khadse — strictly grounded in verified experience
 * and public GitHub repositories. No unverified unit tests, CI/CD, or full Azure claims.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Avinash Khadse',
  displayName: 'Avinash Khadse',
  firstName: 'AVINASH',
  seriesTag: 'THE SERIES',
  originalLabel: 'A KHADSE ORIGINAL',
  role: '.NET Backend & Microservices Engineer',
  tagline: ['.NET Core', 'Microservices', 'SQL Server'],
  intro:
    'Software Engineer with 4+ years building high-throughput transactional backends, real-time systems (SignalR, Redis, RabbitMQ), and enterprise applications using C#, .NET Core, and SQL Server. Optimized a 30M+ record ingestion pipeline by ~75% and delivered the global ERRP portal solo from 0 to 1.',
  location: 'Jalna, Maharashtra, India · Open to India & Global Remote',
  email: 'avinashkhadse21@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/avinashkhadse',
    github: 'https://github.com/avinashkhadse',
    portfolio: 'https://avinashkhadse.github.io',
  },
  resumePdf: '/assets/Avinash_Khadse_DotNet_Resume.pdf',
  indiaCvPdf: '/assets/Avinash_Khadse_DotNet_CV.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Avinash Khadse',
  },
  interests: ['Distributed Systems', 'High-Throughput Data Pipelines', 'Real-Time Messaging'],
};

export const education = [
  {
    school: "MSS's College of Engineering and Technology",
    place: 'Jalna, Maharashtra',
    degree: 'B.E. in Computer Science and Engineering',
    period: 'Oct 2022',
    score: '71.80%',
  },
];

export const experience = [
  {
    company: 'GammaStack Pvt. Ltd.',
    role: 'Software Engineer',
    place: 'India',
    period: 'Apr 2025 – Present',
    points: [
      'Built microservices and REST APIs for iGaming and real-time transactional platforms using C#, .NET Core, EF, Dapper, SQL Server, and Docker on Linux servers.',
      'Optimized a 30M+ record ingestion pipeline using parallel processing, async/await, Redis caching, and RabbitMQ (~75% faster: 20–30 min → ~5 min avg, 6–8 min peak).',
      'Implemented real-time streaming updates using SignalR and WebSockets.',
    ],
  },
  {
    company: 'Cummins Technologies Pvt. Ltd.',
    role: 'Senior Software Engineer',
    place: 'India',
    period: 'Feb 2024 – Mar 2025',
    points: [
      'Sole developer on the global ERRP (Employee Requisition Request Portal) from architecture to production rollout, plus 8+ supply chain, finance, and manufacturing systems.',
      'Tuned SQL Server performance through stored procedures, indexing, user-defined functions, and query optimization across C#, .NET, WebForms, and LINQ codebases.',
    ],
  },
  {
    company: 'Invatu Technologies Pvt. Ltd.',
    role: 'Senior Software Engineer',
    place: 'India',
    period: 'Nov 2023 – Feb 2024',
    points: [
      'Built .NET MVC, LINQ, async/await, and MySQL features for a cryptocurrency platform and client web applications.',
      'Worked with HTML, CSS, jQuery, Azure Service Bus (basic), and IIS hosting deployments.',
    ],
  },
  {
    company: 'Synechron Technologies Pvt. Ltd.',
    role: 'Graduate Trainee .NET Developer',
    place: 'India',
    period: 'Nov 2022 – Nov 2023',
    points: [
      'Developed Awards & Achievements and Employee Anniversary modules using ASP.NET Core, C#, Angular, LINQ, async/await, and SQL Server.',
    ],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  github?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'gammastack-pipeline',
    title: '30M+ Record Ingestion Pipeline',
    year: '2025',
    genre: 'Microservices • Real-Time • Performance',
    logline: 'High-throughput transactional data pipeline optimized from 20–30 minutes down to ~5 minutes.',
    stack: ['C#', '.NET Core', 'Redis', 'RabbitMQ', 'Dapper', 'SignalR', 'SQL Server', 'Docker'],
    build: [
      'Re-architected a heavy sequential ingestion flow into decoupled RabbitMQ queues with parallel async/await .NET Core workers.',
      'Added Redis caching for repeated lookups, moved heavy batch paths to Dapper, and pushed real-time status updates via SignalR/WebSockets.',
    ],
    features: [
      'Parallel processing with async/await workers',
      'RabbitMQ asynchronous message buffering',
      'Redis hot-lookup caching layer',
      'Dapper high-speed SQL Server bulk access',
      'Real-time updates via SignalR & WebSockets',
    ],
    metrics: [
      { value: '30M+', label: 'records processed' },
      { value: '~75%', label: 'faster completion' },
      { value: '~5 min', label: 'avg runtime (from 20–30m)' },
      { value: '6–8 min', label: 'peak load runtime' },
    ],
    palette: { from: '#071b1e', via: '#0f4c52', to: '#07090d', accent: '#2dd4bf' },
    motif: 'flow',
  },
  {
    id: 'errp-portal',
    title: 'Employee Requisition Request Portal',
    year: '2024',
    genre: 'Enterprise • Solo 0→1 • Role-Based',
    logline: 'Global PPE & Uniform requisition system built solo from scratch at Cummins Technologies.',
    stack: ['C#', '.NET', 'WebForms', 'LINQ', 'SQL Server', 'IIS'],
    build: [
      'Designed and built the complete application end-to-end as the sole developer for employee PPE, uniform, and temporary visitor requests.',
      'Implemented role-based authorization (Employee vs Admin), 6-digit OTP verification on handover, and live stock analytics reports.',
    ],
    features: [
      'Employee & Admin role-based access control',
      'PPE, Uniform (Male/Female) & Visitor request flows',
      'Automated 6-digit OTP verification on handover',
      'Restricted inventory report & stock comparison chart',
      'SQL Server stored procedures, indexing & UDFs',
    ],
    metrics: [
      { value: '0→1', label: 'solo developer build' },
      { value: '8+', label: 'enterprise apps supported' },
      { value: 'RBAC', label: 'Employee / Admin access guard' },
    ],
    palette: { from: '#1e1608', via: '#5c3c0e', to: '#08070a', accent: '#f59e0b' },
    motif: 'shield',
  },
  {
    id: 'structured-log-explorer',
    title: 'StructuredLogExplorer',
    year: '2026',
    genre: 'Featured • .NET 8 • Streaming',
    logline: 'Log search web app & core library scanning .txt and .log files using parallel processing and IAsyncEnumerable streaming.',
    stack: ['.NET 8', 'ASP.NET Core MVC', 'Web API', 'C#'],
    build: [
      'Sanitized public demo scanning structured .txt and .log files concurrently with CancellationToken support.',
      'Streams matching results via IAsyncEnumerable; run with Multiple startup projects in Visual Studio.',
    ],
    features: [
      'Parallel scanning across .txt & .log files',
      'IAsyncEnumerable streaming results',
      'CancellationToken cooperative stop support',
      'ASP.NET Core MVC & Web API solution structure',
    ],
    metrics: [
      { value: '.NET 8', label: 'target runtime (net8.0)' },
      { value: 'main / dev', label: 'branches pushed' },
    ],
    github: 'https://github.com/avinashkhadse/StructuredLogExplorer',
    palette: { from: '#071b24', via: '#0e4c63', to: '#06080d', accent: '#38bdf8' },
    motif: 'tenants',
  },
  {
    id: 'risk-formula-webforms',
    title: 'RiskFormulaWebFormsDemo',
    year: '2026',
    genre: 'Legacy • .NET 4.7.2 • WebForms',
    logline: 'Legacy WebForms odds and percentage risk-formula calculator with Decimal and American odds conversion.',
    stack: ['.NET Framework 4.7.2', 'ASP.NET WebForms', 'C#'],
    build: [
      'Sanitized reference copy demonstrating ApplyPercentage calculations and Decimal/American odds conversions.',
      'Requires NuGet package restore (packages.config) and local Visual Studio / MSBuild verification.',
    ],
    features: [
      'ApplyPercentage risk calculation logic',
      'Decimal & American odds format conversion',
      'Legacy ASP.NET WebForms reference code',
    ],
    metrics: [
      { value: '4.7.2', label: '.NET Framework' },
      { value: 'main / dev', label: 'branches pushed' },
    ],
    github: 'https://github.com/avinashkhadse/RiskFormulaWebFormsDemo',
    palette: { from: '#240b12', via: '#6b1d30', to: '#08060a', accent: '#fb7185' },
    motif: 'shield',
  },
  {
    id: 'store-system',
    title: 'StoreSystem',
    year: '2025',
    genre: 'Inventory API • .NET 6 • JWT',
    logline: 'ASP.NET Core 6 Web API for mobile store inventory, sales, bulk imports, and financial reporting.',
    stack: ['ASP.NET Core 6', 'EF Core', 'JWT', 'C#'],
    build: [
      'Built backend endpoints for mobile store stock tracking, sales workflows, bulk imports, and financial reports.',
      'Protected API endpoints with JWT authentication and persisted data through Entity Framework Core.',
    ],
    features: [
      'Inventory & sales management endpoints',
      'Bulk import workflow',
      'Financial reporting APIs',
      'JWT authentication with EF Core',
    ],
    metrics: [
      { value: '.NET 6', label: 'ASP.NET Core Web API' },
      { value: 'JWT', label: 'auth layer' },
    ],
    github: 'https://github.com/avinashkhadse/StoreSystem',
    palette: { from: '#0c1f1a', via: '#145242', to: '#070a09', accent: '#34d399' },
    motif: 'tenants',
  },
  {
    id: 'dating-app',
    title: 'DatingApp',
    year: '2025',
    genre: 'Backend API • .NET 7 • SQLite',
    logline: 'ASP.NET Core 7 Web API backend built with Entity Framework Core and SQLite.',
    stack: ['ASP.NET Core 7', 'EF Core', 'SQLite', 'C#'],
    build: [
      'Structured REST backend API using ASP.NET Core 7, Entity Framework Core, and SQLite storage.',
    ],
    features: [
      'ASP.NET Core 7 Web API architecture',
      'EF Core data layer with SQLite',
    ],
    metrics: [
      { value: '.NET 7', label: 'ASP.NET Core Web API' },
      { value: 'SQLite', label: 'database' },
    ],
    github: 'https://github.com/avinashkhadse/DatingApp',
    palette: { from: '#1a0c24', via: '#4b1f69', to: '#07060b', accent: '#c084fc' },
    motif: 'flow',
  },
  {
    id: 'treenode-mvc',
    title: 'TreeNodeMVC',
    year: '2025',
    genre: 'Tree UI • MVC 5 • SQL Server',
    logline: 'ASP.NET MVC 5 app rendering hierarchical tree views with Entity Framework 6, SQL Server, and jQuery jsTree.',
    stack: ['ASP.NET MVC 5', 'EF 6', 'SQL Server', 'jQuery jsTree'],
    build: [
      'Implements hierarchical parent-child tree visualization combining EF 6 and SQL Server with jQuery jsTree.',
    ],
    features: [
      'Hierarchical tree node rendering',
      'Entity Framework 6 & SQL Server backend',
      'jQuery jsTree frontend integration',
    ],
    metrics: [
      { value: 'MVC 5', label: 'ASP.NET framework' },
      { value: 'jsTree', label: 'tree UI' },
    ],
    github: 'https://github.com/avinashkhadse/TreeNodeMVC',
    palette: { from: '#0b1826', via: '#173d66', to: '#06080d', accent: '#60a5fa' },
    motif: 'tenants',
  },
  {
    id: 'c-interview',
    title: 'C-Interview',
    year: '2025',
    genre: 'Design Pattern • C# • .NET 4.7.2',
    logline: 'Console application demonstrating the Composite design pattern for async file and console logging.',
    stack: ['C#', '.NET Framework 4.7.2', 'Composite Pattern'],
    build: [
      'Clean console demonstration combining multiple log sinks (file & console) through the Composite pattern.',
    ],
    features: [
      'Composite design pattern implementation',
      'Async file & console logging sinks',
    ],
    metrics: [
      { value: '4.7.2', label: '.NET Framework' },
      { value: 'Composite', label: 'design pattern' },
    ],
    github: 'https://github.com/avinashkhadse/C-Interview',
    palette: { from: '#1f160c', via: '#593c18', to: '#090705', accent: '#fbbf24' },
    motif: 'flow',
  },
];

export type Achievement = {
  id: string;
  laurel: string;
  title: string;
  org: string;
  detail: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'pipeline-opt',
    laurel: 'Performance Win',
    title: '~75% Faster Ingestion',
    org: 'GammaStack Pvt. Ltd.',
    detail: 'Cut 30M+ record batch runtime from 20–30 min down to ~5 min avg (6–8 min peak).',
  },
  {
    id: 'errp-solo',
    laurel: '0→1 Ownership',
    title: 'Solo Global ERRP Build',
    org: 'Cummins Technologies',
    detail: 'Architected, coded, and rolled out the Employee Requisition Request Portal single-handedly.',
  },
  {
    id: 'enterprise-scale',
    laurel: 'Delivery Scale',
    title: '8+ Enterprise Systems',
    org: 'Cummins Technologies',
    detail: 'Delivered & tuned supply chain, finance, and manufacturing apps on SQL Server.',
  },
];

export type Certification = { issuer: string; name: string; link: string };

export const certifications: Certification[] = [];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'backend',
    title: 'Backend & APIs',
    subtitle: 'Core .NET engineering',
    skills: [
      { name: 'C#', mono: 'C#' },
      { name: '.NET Core', mono: '.NET' },
      { name: 'ASP.NET Web API', mono: 'API' },
      { name: '.NET MVC', mono: 'MVC' },
      { name: 'WebForms', mono: 'WF' },
      { name: 'Microservices', mono: 'MS' },
      { name: 'LINQ', mono: 'LINQ' },
      { name: 'async/await', mono: 'ASY' },
    ],
  },
  {
    id: 'data',
    title: 'Data & ORMs',
    subtitle: 'Storage & query tuning',
    skills: [
      { name: 'SQL Server', mono: 'SQL' },
      { name: 'MySQL', mono: 'MY' },
      { name: 'Entity Framework', mono: 'EF' },
      { name: 'Dapper', mono: 'DAP' },
      { name: 'ADO.NET', mono: 'ADO' },
      { name: 'Stored Procedures', mono: 'SP' },
      { name: 'Indexing & Query Tuning', mono: 'IDX' },
    ],
  },
  {
    id: 'realtime',
    title: 'Real-Time & Messaging',
    subtitle: 'Concurrency & caching',
    skills: [
      { name: 'SignalR', mono: 'SR' },
      { name: 'WebSockets', mono: 'WS' },
      { name: 'Redis', mono: 'RED' },
      { name: 'RabbitMQ', mono: 'RMQ' },
      { name: 'Azure Service Bus', mono: 'ASB', note: 'Basic' },
    ],
  },
  {
    id: 'hosting-ui',
    title: 'Hosting & Frontend',
    subtitle: 'Deployment & UI',
    skills: [
      { name: 'Docker (Linux)', mono: 'DKR' },
      { name: 'IIS Hosting', mono: 'IIS' },
      { name: 'Angular', mono: 'NG' },
      { name: 'jQuery', mono: 'JQ' },
      { name: 'HTML / CSS / JS', mono: 'WEB' },
    ],
  },
];

export const skillEvidence: Record<string, string[]> = {
  // Backend & APIs
  'C#': ['GammaStack', 'Cummins', 'Invatu', 'Synechron'],
  '.NET Core': ['GammaStack', 'Cummins', 'Invatu', 'Synechron'],
  'ASP.NET Web API': ['GammaStack', 'Cummins', 'Invatu', 'Synechron'],
  '.NET MVC': ['GammaStack', 'Cummins', 'Invatu', 'Synechron'],
  'WebForms': ['Cummins', 'Invatu', 'Synechron'],
  'Microservices': ['GammaStack', 'Cummins', 'Invatu', 'Synechron'],
  'LINQ': ['GammaStack', 'Cummins', 'Invatu', 'Synechron'],
  'async/await': ['GammaStack', 'Cummins', 'Invatu', 'Synechron'],
  // Data & ORMs
  'SQL Server': ['GammaStack', 'Cummins', 'Invatu', 'Synechron'],
  'MySQL': ['GammaStack', 'Cummins', 'Invatu', 'Synechron'],
  'Entity Framework': ['GammaStack', 'Cummins', 'Invatu', 'Synechron'],
  'Dapper': ['GammaStack'],
  'ADO.NET': ['GammaStack', 'Cummins', 'Invatu', 'Synechron'],
  'Stored Procedures': ['GammaStack', 'Cummins', 'Invatu', 'Synechron'],
  'Indexing & Query Tuning': ['GammaStack', 'Cummins', 'Invatu', 'Synechron'],
  // Real-Time & Messaging
  'SignalR': ['GammaStack', 'Invatu'],
  'WebSockets': ['GammaStack', 'Cummins', 'Invatu', 'Synechron'],
  'Redis': ['GammaStack', 'Invatu'],
  'RabbitMQ': ['GammaStack'],
  'Azure Service Bus': ['Invatu (basic)'],
  // Hosting & Frontend
  'Docker (Linux)': ['GammaStack'],
  'IIS Hosting': ['GammaStack', 'Cummins', 'Invatu', 'Synechron'],
  'Angular': ['Synechron'],
  'jQuery': ['GammaStack', 'Cummins', 'Invatu', 'Synechron'],
  'HTML / CSS / JS': ['GammaStack', 'Cummins', 'Invatu', 'Synechron'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

export const seasons: Season[] = [
  {
    number: 4,
    title: 'Real-Time Scale — GammaStack',
    period: 'Apr 2025 – Present',
    synopsis: 'Building high-throughput iGaming & transactional microservices on .NET Core, Docker on Linux, Redis, RabbitMQ, and SignalR.',
    episodes: [
      {
        code: 'S04 E01',
        title: '30M+ Record Pipeline Optimization',
        description: 'Moved heavy sequential ingestion to RabbitMQ queues, parallel async/await .NET Core workers, Redis caching, and Dapper bulk reads — cutting runtime by ~75% (20–30 min → ~5 min avg, 6–8 min peak).',
        tags: ['RabbitMQ', 'Redis', 'Dapper', 'SignalR', 'Docker'],
        runtime: 'Software Engineer',
        palette: { from: '#071b1e', via: '#0f4c52', to: '#07090d', accent: '#2dd4bf' },
      },
    ],
  },
  {
    number: 3,
    title: 'Solo 0→1 Ownership — Cummins',
    period: 'Feb 2024 – Mar 2025',
    synopsis: 'Owned global manufacturing & supply chain apps including building the Employee Requisition Request Portal (ERRP) solo from scratch.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'Global ERRP & 8+ Enterprise Apps',
        description: 'Architected and delivered ERRP single-handedly with Employee/Admin RBAC, 6-digit OTP verification, and stock analytics, while tuning SQL Server stored procedures, indexing, and UDFs.',
        tags: ['C#', '.NET', 'WebForms', 'SQL Server', 'LINQ'],
        runtime: 'Senior Software Engineer',
        palette: { from: '#1e1608', via: '#5c3c0e', to: '#08070a', accent: '#f59e0b' },
      },
    ],
  },
  {
    number: 2,
    title: 'Web Platforms — Invatu',
    period: 'Nov 2023 – Feb 2024',
    synopsis: 'Delivered .NET MVC & MySQL modules for cryptocurrency and client web platforms.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'Crypto Platform & Client Modules',
        description: 'Shipped .NET MVC and MySQL features with jQuery, IIS hosting deployments, and basic Azure Service Bus messaging.',
        tags: ['.NET MVC', 'MySQL', 'jQuery', 'IIS'],
        runtime: 'Senior Software Engineer',
        palette: { from: '#0b1826', via: '#173d66', to: '#06080d', accent: '#60a5fa' },
      },
    ],
  },
  {
    number: 1,
    title: 'The Pilot — Synechron',
    period: 'Nov 2022 – Nov 2023',
    synopsis: 'Started full-time .NET engineering delivering internal employee engagement modules.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'ASP.NET Core & Angular Modules',
        description: 'Built Awards & Achievements and Employee Anniversary modules using ASP.NET Core, C#, Angular, LINQ, async/await, and SQL Server.',
        tags: ['ASP.NET Core', 'Angular', 'SQL Server'],
        runtime: 'Graduate Trainee .NET Developer',
        palette: { from: '#1a0c24', via: '#4b1f69', to: '#07060b', accent: '#c084fc' },
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Performance Win', title: '30M+ Pipeline (~75% Faster)', detail: '20–30 min → ~5 min avg with Redis, RabbitMQ & Dapper.', palette: { from: '#071b1e', via: '#0f4c52', to: '#07090d', accent: '#2dd4bf' } },
  { label: '0→1 Ownership', title: 'Solo ERRP Portal Build', detail: 'End-to-end delivery at Cummins Technologies.', palette: { from: '#1e1608', via: '#5c3c0e', to: '#08070a', accent: '#f59e0b' } },
  { label: 'Featured · .NET 8', title: 'StructuredLogExplorer', detail: 'Parallel log scanner with IAsyncEnumerable streaming.', palette: { from: '#071b24', via: '#0e4c63', to: '#06080d', accent: '#38bdf8' } },
  { label: 'Web API · .NET 6', title: 'StoreSystem', detail: 'Inventory, sales, bulk import & JWT API.', palette: { from: '#0c1f1a', via: '#145242', to: '#070a09', accent: '#34d399' } },
];

export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Backend Core',
    title: 'Avinash Khadse',
    lines: ['4+ years shipping production .NET backends across GammaStack, Cummins, Invatu & Synechron.'],
    chips: ['C#', '.NET Core', 'Microservices', 'SQL Server'],
  },
  {
    kicker: 'Performance',
    title: '30M+ Records, ~75% Faster',
    lines: ['Replaced sequential loading with RabbitMQ queues, Redis caching, Dapper, and parallel async/await workers.'],
    chips: ['20–30m → ~5m', 'SignalR', 'Docker on Linux'],
  },
  {
    kicker: '0→1 Ownership',
    title: 'Global ERRP Portal',
    lines: ['Built end-to-end as the sole developer at Cummins, alongside 8+ supply chain & finance systems.'],
    chips: ['RBAC', 'OTP Flow', 'SQL Tuning'],
  },
];

export type ProfileId = 'avinash' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'avinash',
    name: 'Avinash',
    blurb: 'The full series, in order',
    color: '#2dd4bf',
    order: ['about', 'originals', 'journey', 'skills', 'picks', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Impact & resume first',
    color: '#38bdf8',
    order: ['about', 'moments', 'originals', 'journey', 'skills', 'picks', 'story'],
  },
  {
    id: 'developer',
    name: 'Engineer',
    blurb: 'Projects & stack first',
    color: '#34d399',
    order: ['originals', 'skills', 'picks', 'journey', 'about', 'moments', 'story'],
  },
  {
    id: 'creative',
    name: 'Quick Tour',
    blurb: 'Highlights first',
    color: '#f59e0b',
    order: ['picks', 'originals', 'about', 'moments', 'journey', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'The Pilot', meta: 'Who I am', palette: { from: '#071b1e', via: '#0f4c52', to: '#07090d', accent: '#2dd4bf' } },
  journey: { nav: 'Journey', card: 'Seasons', meta: '4 Companies', palette: { from: '#1e1608', via: '#5c3c0e', to: '#08070a', accent: '#f59e0b' } },
  originals: { nav: 'Projects', card: 'Originals', meta: '8 Case Studies', palette: { from: '#071b24', via: '#0e4c63', to: '#06080d', accent: '#38bdf8' } },
  picks: { nav: 'Highlights', card: 'Top Picks', meta: 'Key Wins', palette: { from: '#0c1f1a', via: '#145242', to: '#070a09', accent: '#34d399' } },
  skills: { nav: 'Stack', card: 'Genres', meta: 'Verified Skills', palette: { from: '#1a0c24', via: '#4b1f69', to: '#07060b', accent: '#c084fc' } },
  moments: { nav: 'Impact', card: 'Awards', meta: 'Milestones', palette: { from: '#240b12', via: '#6b1d30', to: '#08060a', accent: '#fb7185' } },
  story: { nav: 'Contact', card: 'Next Season', meta: 'Hire / Connect', palette: { from: '#0b1826', via: '#173d66', to: '#06080d', accent: '#60a5fa' } },
};
