/**
 * Central portfolio data — generated from Shree Raksha's resume (Shree_Raksha_Sivasubramani_Resume.pdf).
 * Every fact on the site comes from this file. Update it here and the whole site follows.
 * Nothing here should be added unless it appears on the resume.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Shree Raksha Sivasubramani',
  displayName: 'Shree Raksha',
  firstName: 'SHREE RAKSHA',
  seriesTag: 'DATA ANALYST',
  /** Fictional studio card shown at the very start of the opening sequence. */
  originalLabel: 'A SIVASUBRAMANI ORIGINAL',
  role: 'Data Analyst & Technical Consultant',
  tagline: ['Data Migration', 'Analytics', 'AI Integration'],
  intro:
    "Results-oriented Data Analyst & Technical Consultant on an approved H-1B (transfer sponsorship required), with a STEM Master's in Data Analytics and 2+ years of experience specializing in data migration, AI-driven workflow automation, cloud data warehousing, and business intelligence solutions. Expertise in architecting ETL/ELT pipelines, automating business file transformations using AI tools, and delivering advanced financial and sales analytics across pharmaceutical and enterprise sectors. Proficient in SQL, Python, Snowflake, dbt Cloud, AWS S3, Palantir Foundry, and Tableau.",
  /** Condensed from `intro` (same resume wording, fewer lines) so the hero billboard stays on one screen. */
  heroIntro:
    "Data Analyst & Technical Consultant on an approved H-1B (transfer sponsorship required), with a STEM Master's in Data Analytics and 2+ years in data migration, AI-driven workflow automation, cloud data warehousing, and BI. Proficient in SQL, Python, Snowflake, dbt Cloud, AWS S3, Palantir Foundry, and Tableau.",
  location: 'Worcester, MA',
  email: 'shreerakshu02@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/rakshasivasubramani',
    github: 'https://github.com/Rakshu2141',
  },
  resumePdf: '/assets/Shree_Raksha_Resume.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Shree Raksha Sivasubramani',
  },
  /** From the resume summary: "specializing in data migration, AI-driven workflow automation, cloud data warehousing, and business intelligence solutions". */
  specializations: ['Data Migration', 'AI-Driven Workflow Automation', 'Cloud Data Warehousing', 'Business Intelligence'],
  /** From the resume summary: "Proficient in SQL, Python, Snowflake, dbt Cloud, AWS S3, Palantir Foundry, and Tableau". */
  proficientIn: ['SQL', 'Python', 'Snowflake', 'dbt Cloud', 'AWS S3', 'Palantir Foundry', 'Tableau'],
};

export const education = [
  {
    school: 'Clark University',
    place: 'Worcester, MA',
    degree: 'Master of Science — Data Analytics (STEM)',
    period: 'December 2023',
    score: 'GPA 3.94/4.0',
  },
  {
    school: 'PSG College of Technology',
    place: 'Coimbatore, India',
    degree: 'Bachelor of Technology — Information Technology',
    period: 'May 2022',
    score: 'GPA 8.5/10',
  },
];

export const experience = [
  {
    company: 'Marlabs LLC',
    role: 'Data Analyst / Technical Consultant',
    place: 'Boston, MA',
    period: 'July 2025 – Present',
    points: [
      'Project BREAKAWAY & SAP HANA Migration: Lead data analysis and pipeline engineering efforts supporting end-to-end data migration from legacy SAP ECC systems to SAP HANA and Snowflake.',
      'AI Tool Integration & Automated Template Creation: Spearheaded the implementation of AI tools to parse, analyze, and convert static business files into automated, reusable data processing templates, reducing manual report preparation time.',
      'Pharmaceutical & Market Access Analytics: Build scalable data transformation models in dbt Cloud using SQL to drive Gross-to-Net (GTN) variance analysis, Daily Sales Unit (DSU) reporting, and post-deal contract evaluation.',
      'Cross-System Data Reconciliation: Ingest actuals and forecasting data from Model N, SAP, and AWS S3 via Fivetran, conducting multi-system reconciliation using Palantir Foundry to validate revenue and volume variances.',
      'Workflow Automation: Orchestrate Python and Apache Airflow scripts for automated data extraction, error monitoring, and dynamic dashboard feeds in Tableau and SAP Analytics Cloud (SAC).',
    ],
  },
  {
    company: 'Enterprise Solutions, Inc.',
    role: 'Business Analyst / Technical Consultant (Client: LTIMindtree)',
    place: 'Naperville, IL',
    period: 'June 2024 – July 2025',
    points: [
      'Technical Assessment & Integration: Led the design and technical setup connecting SAP modules (Sales, Billing, Finance) with cloud platforms.',
      'B2B Supply Chain Data Ingestion: Configured real-time B2B integration pathways between Uptimize, AWS S3, and external trade partners (wholesalers and specialty pharmacies) using Fivetran.',
      'Quality Assurance & Testing: Developed and executed automated test scripts to ensure data integrity during inventory and ex-factory sales forecasting updates.',
    ],
  },
  {
    company: 'Tata Consultancy Services',
    role: 'Data Analyst Intern',
    place: 'Bangalore, India',
    period: 'February 2022 – July 2022',
    points: [
      'Large-Scale Data Engineering: Processed over 3 million data points using SQL and Python (Pandas) to support machine learning models for predictive health diagnostic systems.',
      'Executive Dashboarding: Designed executive analysis dashboards in Tableau, improving assessment accuracy and reporting efficiency by 30%.',
    ],
  },
  {
    company: 'Samsung',
    role: 'User Interface Intern',
    place: 'Bangalore, India',
    period: 'May 2021 – January 2022',
    points: [
      'Server-Driven Architecture: Engineered a Server-Driven UI (SDUI) framework using React Native, Node.js, and Firebase, increasing front-end rendering efficiency by 35%.',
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
  /** Omit when the repository isn't public — the GitHub button is hidden instead of linking to a 404. */
  github?: string;
  palette: Palette;
  /** Which key-art illustration `ProjectArt` draws for this project. */
  motif: 'sentiment' | 'dashboard' | 'map' | 'lock' | 'ensemble';
};

export const projects: Project[] = [
  {
    id: 'imdb-sentiment',
    title: 'IMDB Sentiment Analysis',
    year: '2022–23',
    genre: 'NLP • Text Analytics • Python',
    logline: 'Applied NLP techniques in Python to perform sentiment analysis on large-scale textual user review datasets.',
    stack: ['Python', 'NLP', 'Sentiment Analysis', 'Text Analytics'],
    build: [
      'Applied NLP techniques in Python to perform sentiment analysis on large-scale textual user review datasets.',
    ],
    features: [
      'NLP techniques in Python',
      'Sentiment analysis',
      'Large-scale textual user review datasets',
    ],
    metrics: [
      { value: 'NLP', label: 'techniques used' },
      { value: 'Python', label: 'language' },
      { value: 'Academic', label: 'project type' },
      { value: 'Clark', label: 'university' },
    ],
    palette: { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' },
    motif: 'sentiment',
  },
  {
    id: 'temu-analytics',
    title: 'Temu Supply Chain Analytics',
    year: '2022–23',
    genre: 'Tableau • Analytics • Visualization',
    logline: 'Constructed interactive Tableau dashboards to optimize warehouse allocation and logistics management.',
    stack: ['Tableau', 'Data Visualization', 'Supply Chain'],
    build: [
      'Constructed interactive Tableau dashboards to optimize warehouse allocation and logistics management.',
    ],
    features: [
      'Interactive Tableau dashboards',
      'Warehouse allocation',
      'Logistics management',
    ],
    metrics: [
      { value: 'Tableau', label: 'platform' },
      { value: 'Supply Chain', label: 'domain' },
      { value: 'Academic', label: 'project type' },
      { value: 'Clark', label: 'university' },
    ],
    palette: { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' },
    motif: 'dashboard',
  },
  {
    id: 'la-crime-splunk',
    title: 'LA Crime Analysis',
    year: '2022–23',
    genre: 'Splunk • Data Analysis • Public Safety',
    logline: 'Processed municipal datasets in Splunk Enterprise to highlight pattern trends and demographic distribution.',
    stack: ['Splunk', 'Data Analysis', 'Pattern Trends'],
    build: [
      'Processed municipal datasets in Splunk Enterprise to highlight pattern trends and demographic distribution.',
    ],
    features: [
      'Splunk Enterprise',
      'Pattern trends',
      'Demographic distribution',
      'Municipal datasets',
    ],
    metrics: [
      { value: 'Splunk', label: 'platform' },
      { value: 'Municipal', label: 'data source' },
      { value: 'Academic', label: 'project type' },
      { value: 'Clark', label: 'university' },
    ],
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'map',
  },
  {
    id: 'secure-ota',
    title: 'Secure OTA Update System',
    year: '2018–22',
    genre: 'Security • Cloud • Encryption',
    logline: 'Implemented AES encryption on cloud networks for secure vehicle software deployment.',
    stack: ['AES Encryption', 'Cloud Networks', 'Security'],
    build: [
      'Implemented AES encryption on cloud networks for secure vehicle software deployment.',
    ],
    features: [
      'AES encryption',
      'Cloud networks',
      'Secure vehicle software deployment',
    ],
    metrics: [
      { value: 'AES', label: 'encryption' },
      { value: 'Vehicle', label: 'application' },
      { value: 'Academic', label: 'project type' },
      { value: 'PSG', label: 'college' },
    ],
    palette: { from: '#1a0d02', via: '#8a4a07', to: '#0a0806', accent: '#ffb547' },
    motif: 'lock',
  },
  {
    id: 'heart-disease-ml',
    title: 'Heart Disease Prediction Model',
    year: '2018–22',
    genre: 'Machine Learning • Healthcare • Prediction',
    logline: 'Developed an ensemble multi-level stacking model for predictive diagnosis of heart disease.',
    stack: ['Machine Learning', 'Ensemble Methods', 'Healthcare', 'Predictive Diagnosis'],
    build: [
      'Developed an ensemble multi-level stacking model for predictive diagnosis.',
    ],
    features: [
      'Ensemble multi-level stacking model',
      'Predictive diagnosis',
    ],
    metrics: [
      { value: 'Ensemble', label: 'model type' },
      { value: 'Healthcare', label: 'domain' },
      { value: 'Academic', label: 'project type' },
      { value: 'PSG', label: 'college' },
    ],
    palette: { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' },
    motif: 'ensemble',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'ai-enablement-award',
    title: 'AI Enablement Award',
    org: 'EMD Serono (Merck, Client)',
    detail: 'Certificate of appreciation from EMD Serono, Nov 2026, in recognition of great work.',
    laurel: 'Industry Recognition',
    link: '/assets/ai-enablement-award.webp',
  },
  {
    id: 'top-gpa',
    title: 'Top Academic Performance',
    org: 'Clark University',
    detail: 'MS Data Analytics (STEM) with GPA 3.94/4.0 at Clark University.',
    laurel: 'Academic Excellence',
  },
  {
    id: 'alpha-epsilon-lambda',
    title: 'Alpha Epsilon Lambda Honor Society',
    org: 'Clark University',
    detail: 'Nominated to join Alpha Epsilon Lambda, national honor society recognizing outstanding graduate and professional school students. Top 15% of students at Clark University School of Professional Studies.',
    laurel: 'Academic Honor',
    link: 'https://www.linkedin.com/feed/update/urn:li:activity:7197391512408576000/',
  },
  {
    id: 'graduate-conference',
    title: 'Graduate Conference Presenter',
    org: 'Clark University',
    detail: 'Selected to present "Sentiment Analysis of IMDb Reviews - NLP & ML Approach" at the 20th Graduate Student Council Multidisciplinary Conference. Project handpicked for presentation.',
    laurel: 'Research Excellence',
    link: 'https://www.linkedin.com/feed/update/urn:li:activity:7175943384258220033/',
  },
];

/** `link` is omitted when there is no public credential page — the card then renders without the link. */
export type Certification = { issuer: string; name: string; link?: string };

export const certifications: Certification[] = [
  { issuer: 'Tableau', name: 'Tableau Desktop Specialist', link: 'https://skillshop.credential.net/profile/rakshu2141/wallet' },
  { issuer: 'AWS', name: 'AWS Certified Associate Developer', link: 'https://skillshop.credential.net/profile/rakshu2141/wallet' },
  { issuer: 'Snowflake', name: 'Snowflake Certification', link: 'https://skillshop.credential.net/profile/rakshu2141/wallet' },
  { issuer: 'Docker', name: 'Docker Certification' },
  { issuer: 'Google', name: 'Google Analytics Certification', link: 'https://skillshop.credential.net/profile/rakshu2141/wallet' },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'migration',
    title: 'Data Migration',
    subtitle: 'Enterprise system migration',
    skills: [
      { name: 'SAP HANA', mono: 'Ha' },
      { name: 'dbt Cloud', mono: 'Db' },
      { name: 'Fivetran', mono: 'Fv' },
      { name: 'Apache Airflow', mono: 'Ai' },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud Platforms',
    subtitle: 'Data warehousing & storage',
    skills: [
      { name: 'Snowflake', mono: 'Sf' },
      { name: 'AWS S3', mono: 'S3' },
      { name: 'Palantir Foundry', mono: 'Pf' },
      { name: 'SQL Server', mono: 'Ss' },
      { name: 'MySQL', mono: 'My' },
      { name: 'Firebase', mono: 'Fb' },
      { name: 'MongoDB', mono: 'Mg' },
    ],
  },
  {
    id: 'analytics',
    title: 'Analytics & BI',
    subtitle: 'Visualization & reporting',
    skills: [
      { name: 'Tableau', mono: 'Tb', note: 'Certified' },
      { name: 'Power BI', mono: 'Pb' },
      { name: 'SAP Analytics Cloud', mono: 'Sa' },
      { name: 'Splunk', mono: 'Sp' },
      { name: 'GTN Analysis', mono: 'Gt' },
      { name: 'DSU Reporting', mono: 'Ds' },
    ],
  },
  {
    id: 'ai',
    title: 'AI & Automation',
    subtitle: 'Templates & workflow automation',
    skills: [
      { name: 'AI Tool Integration', mono: 'Ti' },
      { name: 'Template & File Automation', mono: 'Tf' },
      { name: 'Automated Data Validation', mono: 'Dv' },
    ],
  },
  {
    id: 'governance',
    title: 'Governance & Quality',
    subtitle: 'Reconciliation & integrity',
    skills: [
      { name: 'System Reconciliation', mono: 'Sr' },
      { name: 'Variance Analysis', mono: 'Va' },
      { name: 'Real-Time B2B Integration', mono: 'Bi' },
    ],
  },
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Languages',
    skills: [
      { name: 'Python', mono: 'Py' },
      { name: 'SQL', mono: 'Sq' },
    ],
  },
  {
    id: 'libraries',
    title: 'Data Libraries',
    subtitle: 'Analysis & automation',
    skills: [
      { name: 'Pandas', mono: 'Pd' },
      { name: 'NumPy', mono: 'Np' },
    ],
  },
  {
    id: 'frontend',
    title: 'UI Engineering',
    subtitle: 'From the Samsung internship',
    skills: [
      { name: 'React Native', mono: 'Rn' },
      { name: 'Node.js', mono: 'Nj' },
    ],
  },
];

/**
 * Factual cross-references shown when a skill card is hovered/tapped:
 * where the skill appears in the projects, certifications or achievements on the resume.
 */
export const skillEvidence: Record<string, string[]> = {
  'SAP HANA': ['SAP HANA Migration', 'Marlabs LLC'],
  'dbt Cloud': ['GTN & DSU models', 'Marlabs LLC'],
  'Fivetran': ['B2B data ingestion', 'Enterprise Solutions, Inc.', 'Marlabs LLC'],
  'Apache Airflow': ['Workflow automation at Marlabs'],
  'Snowflake': ['Project BREAKAWAY migration', 'Marlabs LLC'],
  'AWS S3': ['Marlabs LLC', 'Enterprise Solutions, Inc.'],
  'Palantir Foundry': ['Cross-system data reconciliation', 'Marlabs LLC'],
  'SQL Server': ['Core competencies'],
  'MySQL': ['Core competencies'],
  'Firebase': ['Samsung Server-Driven UI'],
  'MongoDB': ['Core competencies'],
  'Tableau': ['Tableau Desktop Specialist', 'Temu Analytics', 'TCS dashboards'],
  'Power BI': ['Core competencies'],
  'SAP Analytics Cloud': ['Marlabs LLC', 'Dashboard feeds'],
  'Splunk': ['LA Crime Analysis project'],
  'GTN Analysis': ['Gross-to-Net variance analysis', 'Marlabs LLC'],
  'DSU Reporting': ['Daily Sales Unit reporting', 'Marlabs LLC'],
  'AI Tool Integration': ['AI template automation', 'Marlabs LLC'],
  'Template & File Automation': ['Business files to reusable templates', 'Marlabs LLC'],
  'Automated Data Validation': ['Automated test scripts', 'Enterprise Solutions, Inc.'],
  'System Reconciliation': ['Palantir Foundry', 'Marlabs LLC'],
  'Variance Analysis': ['GTN variance analysis', 'Revenue & volume variances'],
  'Real-Time B2B Integration': ['Uptimize, AWS S3 & Fivetran', 'Enterprise Solutions, Inc.'],
  'Python': ['IMDB Sentiment Analysis', 'TCS data engineering', 'Marlabs workflow automation'],
  'SQL': ['dbt Cloud models at Marlabs', 'TCS data engineering'],
  'Pandas': ['TCS data engineering'],
  'NumPy': ['Core competencies'],
  'React Native': ['Samsung Server-Driven UI'],
  'Node.js': ['Samsung Server-Driven UI'],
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

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Foundation',
    period: '2018 – 2022',
    synopsis: 'BTech Information Technology at PSG College of Technology, India — building the technical foundation with Samsung and TCS internships.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'The Engineer',
        description: 'Bachelor of Technology in Information Technology at PSG College of Technology — graduating with GPA 8.5/10.',
        tags: ['BTech', 'IT', 'GPA 8.5/10'],
        runtime: 'Aug 2018 – May 2022',
        palette: violet,
      },
      {
        code: 'S01 E02',
        title: 'The Builder',
        description: 'User Interface Intern at Samsung — developing Server-Driven UI with React Native and Node.js, increasing rendering efficiency by 35%.',
        tags: ['Samsung', 'React Native', 'Node.js'],
        runtime: 'May 2021 – Jan 2022',
        palette: ocean,
      },
      {
        code: 'S01 E03',
        title: 'The Data Explorer',
        description: 'Data Analyst Intern at TCS — processing 3M+ data points with SQL and Python (Pandas) to support machine learning models for predictive health diagnostics.',
        tags: ['TCS', 'SQL', '3M+ data points'],
        runtime: 'Feb 2022 – Jul 2022',
        palette: crimson,
      },
      {
        code: 'S01 E04',
        title: 'The Visualizer',
        description: 'Designed executive analysis dashboards in Tableau at TCS, improving assessment accuracy and reporting efficiency by 30%.',
        tags: ['Tableau', 'Dashboards', 'Executive reporting'],
        runtime: 'Feb 2022 – Jul 2022',
        palette: amber,
      },
    ],
  },
  {
    number: 2,
    title: 'The Graduate School Arc',
    period: '2022 – 2023',
    synopsis: 'MS Data Analytics (STEM) at Clark University, Worcester, MA — achieving GPA 3.94/4.0.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'The Scholar',
        description: 'Master of Science in Data Analytics (STEM) at Clark University — graduating with GPA 3.94/4.0.',
        tags: ['MS', 'Data Analytics', 'GPA 3.94'],
        runtime: 'Aug 2022 – Dec 2023',
        palette: violet,
      },
      {
        code: 'S02 E02',
        title: 'The Researcher',
        description: 'IMDB Sentiment Analysis project — applying NLP techniques in Python to perform sentiment analysis on large-scale textual user review datasets.',
        tags: ['NLP', 'Python', 'Sentiment Analysis'],
        runtime: 'Academic project',
        palette: crimson,
      },
      {
        code: 'S02 E03',
        title: 'The Analyst',
        description: 'Temu supply chain analytics and LA crime analysis projects using Tableau and Splunk.',
        tags: ['Tableau', 'Splunk', 'Analytics'],
        runtime: 'Academic projects',
        palette: jade,
      },
    ],
  },
  {
    number: 3,
    title: 'The Integration Specialist',
    period: '2024 – 2025',
    synopsis: 'Business Analyst / Technical Consultant at Enterprise Solutions, Inc. (client: LTIMindtree) — connecting SAP modules with cloud platforms and configuring real-time B2B data ingestion.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'The Integrator',
        description: 'Business Analyst / Technical Consultant at Enterprise Solutions, Inc. (client: LTIMindtree) — configuring real-time B2B integration pathways between Uptimize, AWS S3 and trade partners with Fivetran.',
        tags: ['Fivetran', 'AWS S3', 'B2B'],
        runtime: 'Jun 2024 – Jul 2025',
        palette: ocean,
      },
      {
        code: 'S03 E02',
        title: 'The Quality Guardian',
        description: 'Developed and executed automated test scripts to ensure data integrity during inventory and ex-factory sales forecasting updates.',
        tags: ['Testing', 'Automation', 'Data Integrity'],
        runtime: 'Jun 2024 – Jul 2025',
        palette: amber,
      },
      {
        code: 'S03 E03',
        title: 'The Certified',
        description: 'Tableau Desktop Specialist and AWS Certified Associate Developer — credentials listed on the resume.',
        tags: ['Tableau', 'AWS', 'Certifications'],
        runtime: 'Certifications',
        palette: jade,
      },
    ],
  },
  {
    number: 4,
    title: 'The Technical Consultant',
    period: '2025 – Present',
    synopsis: 'Data Analyst / Technical Consultant at Marlabs LLC — leading data analysis and pipeline engineering for SAP HANA migration with AI integration.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'The Migration Architect',
        description: 'Project BREAKAWAY — leading data analysis and pipeline engineering for the migration from legacy SAP ECC systems to SAP HANA and Snowflake.',
        tags: ['SAP HANA', 'Snowflake', 'Project BREAKAWAY'],
        runtime: 'Jul 2025 – Present',
        palette: ocean,
      },
      {
        code: 'S04 E02',
        title: 'The AI Pioneer',
        description: 'Spearheaded AI tools that parse and convert static business files into automated, reusable data processing templates, reducing manual report preparation time.',
        tags: ['AI Integration', 'Automation', 'Templates'],
        runtime: 'Current role',
        palette: violet,
      },
      {
        code: 'S04 E03',
        title: 'The Analytics Engineer',
        description: 'Building dbt Cloud models for Gross-to-Net variance analysis and Daily Sales Unit reporting, and reconciling Model N, SAP and AWS S3 data in Palantir Foundry.',
        tags: ['dbt Cloud', 'GTN', 'Palantir Foundry'],
        runtime: 'Current role',
        palette: crimson,
      },
      {
        code: 'S04 E04',
        title: 'The Automator',
        description: 'Orchestrating Python and Apache Airflow scripts for automated data extraction, error monitoring and dynamic dashboard feeds in Tableau and SAP Analytics Cloud.',
        tags: ['Python', 'Apache Airflow', 'Tableau'],
        runtime: 'Current role',
        palette: amber,
      },
    ],
  },
  {
    number: 5,
    title: "What's Next",
    period: 'Now streaming',
    synopsis: 'The story continues — specializing in data migration, AI-driven workflow automation, cloud data warehousing, and business intelligence solutions.',
    episodes: [
      {
        code: 'S05 E01',
        title: 'The Next Chapter',
        description: 'Continuing to architect ETL/ELT pipelines, automate business file transformations using AI tools, and deliver financial and sales analytics across pharmaceutical and enterprise sectors.',
        tags: ['ETL/ELT', 'AI Automation', 'Analytics'],
        runtime: 'Ongoing',
        palette: violet,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Current role', title: 'Data Analyst', detail: 'Marlabs LLC • SAP HANA Migration', palette: ocean },
  { label: 'Certification', title: 'Tableau Specialist', detail: 'Tableau Desktop Specialist', palette: amber },
  { label: 'Academic excellence', title: 'MS Data Analytics', detail: 'GPA 3.94/4.0 • Clark University', palette: violet },
  { label: 'The big migration', title: 'SAP HANA', detail: 'Project BREAKAWAY • SAP ECC to HANA & Snowflake', palette: crimson },
  { label: 'Data processed', title: '3M+ Data Points', detail: 'TCS Data Analyst Intern • SQL & Python', palette: jade },
  { label: 'Cloud platforms', title: 'Snowflake', detail: 'Cloud data warehousing • AWS S3', palette: ocean },
  { label: 'AI Integration', title: 'AI Automation', detail: 'Business files into reusable templates', palette: violet },
  { label: 'Programming', title: 'Python', detail: 'Pandas • NumPy • Airflow automation', palette: amber },
  { label: 'Analytics platform', title: 'dbt Cloud', detail: 'Data transformation pipelines', palette: crimson },
  { label: 'Experience', title: '2+ Years', detail: 'Data Analyst & Technical Consultant', palette: jade },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Education',
    title: 'MS · Data Analytics',
    lines: ['Clark University, Worcester, MA', 'December 2023 • GPA 3.94/4.0'],
    chips: ['GPA 3.94', 'STEM'],
  },
  {
    kicker: 'Skills',
    title: 'Data first.',
    lines: ['SAP HANA, dbt Cloud, Fivetran · Snowflake, AWS, Palantir', 'Python, Pandas, NumPy · Tableau, Power BI, SAP Analytics'],
    chips: ['Python', 'SAP HANA', 'Snowflake', 'Tableau', 'dbt Cloud'],
  },
  {
    kicker: 'Experience',
    title: '2+ Years',
    lines: ['Marlabs LLC · Data Analyst / Technical Consultant · July 2025 – Present', 'Enterprise Solutions, Inc. · Business Analyst / Technical Consultant · June 2024 – July 2025'],
  },
  {
    kicker: 'Projects',
    title: `${projects.length} Academic Projects`,
    lines: ['IMDB Sentiment Analysis — NLP & Python', 'Temu Supply Chain — Tableau Dashboards', 'LA Crime Analysis — Splunk Enterprise', 'Secure OTA System — AES Encryption', 'Heart Disease Prediction — ML Ensemble Model'],
  },
  {
    kicker: 'Impact',
    title: 'Key Metrics',
    lines: ['3M+ data points processed at TCS', '30% reporting efficiency gain from Tableau dashboards at TCS', '35% front-end rendering efficiency gain at Samsung'],
  },
  {
    kicker: 'Certified',
    title: `${certifications.length} Certifications`,
    lines: [certifications.map((c) => c.issuer).join(' · ')],
  },
  {
    kicker: 'Specializations',
    title: 'Data. Cloud. AI.',
    lines: ['Data migration · AI-driven workflow automation', 'Cloud data warehousing · Business intelligence solutions'],
  },
];

export type ProfileId = 'shree' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'shree',
    name: 'Shree Raksha',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Experience, skills & certifications first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Data Leader',
    blurb: 'Projects, cloud platforms & impact first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story arc & highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Education & experience', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Academic Projects`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Top 10 from the resume', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Moments', card: 'My Achievements', meta: `${achievements.length} Moments • ${certifications.length} Certifications`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};
