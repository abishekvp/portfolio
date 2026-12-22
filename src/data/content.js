/**
 * Static site content.
 *
 * This is the single source of truth for every word and number on the site.
 * Nothing is fetched at runtime: edit this file, rebuild, done.
 */
import portraitImage from '../assets/img/abi.jpg';
import veltechLecture from '../assets/img/events/veltech-guest-lecture-2026.jpeg';

/* ------------------------------------------------------------- Identity ---- */

export const profile = {
  name: 'Abishek',
  firstName: 'Abishek',
  role: 'Software Engineer',
  discipline: 'Backend & Security',
  location: 'Chennai, India',
  email: 'abirajvikram@gmail.com',
  availability: 'Open to backend and security engineering roles',
  links: {
    github: 'https://github.com/abishekvp',
    linkedin: 'https://www.linkedin.com/in/abishek-v-p/',
  },
};

/* ----------------------------------------------------------------- Hero ---- */

export const hero = {
  badge: 'Software Engineer · Backend & Security',
  eyebrowLocation: 'Chennai, India',
  tagline:
    'I build identity, privileged access and secrets infrastructure for enterprise security software.',
  description:
    'Software Engineer at Securden since 2024. I built a Self-Service Password Reset platform from scratch, connected it to Active Directory, Microsoft Entra ID and Google Workspace, and shipped secrets plugins for Terraform, Puppet and Chef with 3,900+ public downloads.',
  primaryCta: { label: 'View experience', href: '#experience' },
  secondaryCta: { label: 'Get in touch', href: '#contact' },
  terminalLabel: 'Open terminal',
  portrait: portraitImage,
  portraitAlt: 'Portrait of Abishek',
  portraitTag: 'Backend & Security',
  facts: [
    { value: 'Identity & PAM', label: 'Password self-service, JIT access APIs, directory sync' },
    { value: 'DevOps secrets plugins', label: 'Terraform · Puppet · Chef · Jenkins · Ansible' },
    { value: 'Live side projects', label: 'Notify · Family Finance' },
  ],
};

/* ---------------------------------------------------------------- About ---- */

export const about = {
  roleBadge: 'Software Engineer · Backend & Security',
  heading: 'Privileged access, directory sync and secrets — built end to end.',
  paragraphs: [
    "I'm a backend engineer working where security meets infrastructure. At Securden I build parts of a privileged access management product that enterprises rely on: password self-service, directory sync, Just-In-Time access APIs, and plugins that keep secrets out of CI/CD pipelines.",
    'During my Computer Science degree at Rajalakshmi Institute of Technology (2020–2024), I worked part-time on websites and client projects at ROOK, Madras Defence Academy and DAAT, and my team won Smart India Hackathon 2022.',
    "Outside work I build live apps like Notify and Family Finance to practise designing systems end to end. I've also trained 600+ students in web development and Git, and given a guest lecture on concurrency.",
  ],
  facts: [
    { label: 'Experience', value: '2.5+ yrs full-time · Securden' },
    { label: 'Education', value: 'B.E. CSE · RIT · 2024' },
    { label: 'Plugin downloads', value: '3,900+' },
    { label: 'Base', value: 'Chennai · Open to relocation' },
  ],
  toolkit: [
    { label: 'Strong', items: ['Python', 'Django', 'PostgreSQL'] },
    { label: 'Identity', items: ['Active Directory', 'Microsoft Entra ID', 'Google Workspace', 'JIT access'] },
    { label: 'DevOps', items: ['Terraform', 'Jenkins', 'Ansible', 'Chef', 'Puppet', 'Git'] },
    { label: 'Also used', items: ['Go', 'Java', 'Ruby', 'JavaScript', 'React', 'Ember'] },
  ],
};

/* ----------------------------------------------------------- Experience ---- */

export const experience = {
  jobs: [
    {
      title: 'Software Engineer',
      company: 'Securden',
      companyUrl: 'https://www.securden.com',
      employmentType: 'Full-time',
      period: 'Mar 2024 — Present',
      location: 'Chennai',
      description: 'Privileged Access Management · Identity · DevOps secrets',
      achievements: [
        'Built a Self-Service Password Reset (SSPR) platform from scratch, supporting Active Directory, Microsoft Entra ID and Google Workspace, so users reset their own passwords without a helpdesk ticket.',
        'Added delta sync for Microsoft Entra ID, fetching only changed users and groups instead of the whole directory on every sync.',
        "Built REST APIs to configure Just-In-Time (JIT) privileged access in Securden's Password Vault.",
        'Built secrets plugins for Terraform (Go), Chef (Ruby), Puppet, Jenkins (Java) and Ansible, so CI/CD pipelines fetch credentials from Securden at run time instead of storing them in plain text. 3,900+ public downloads.',
        "Redesigned the browser extension's UI, added passkey login, and wrote an in-house release script to minify the extension, removing a dependency on an external minification service.",
      ],
      plugins: [
        {
          name: 'Terraform provider',
          language: 'Go',
          platform: 'Terraform Registry',
          url: 'https://registry.terraform.io/providers/SecurdenDevOps/securden/latest',
          downloads: '2,526 (9 versions)',
        },
        {
          name: 'Puppet module',
          language: 'Puppet',
          platform: 'Puppet Forge',
          url: 'https://forge.puppet.com/modules/securden/securden',
          downloads: '756',
        },
        {
          name: 'Chef gem',
          language: 'Ruby',
          platform: 'RubyGems',
          url: 'https://rubygems.org/gems/securden',
          downloads: '664',
        },
        {
          name: 'Jenkins plugin',
          language: 'Java (Maven)',
          platform: 'Bundled with Securden',
          url: '',
          downloads: '—',
        },
        {
          name: 'Ansible plugin',
          language: 'Python',
          platform: 'Bundled with Securden',
          url: '',
          downloads: '—',
        },
      ],
    },
    {
      title: 'Software Engineer',
      company: 'DAAT',
      companyUrl: 'https://daat.group',
      employmentType: 'Part-time',
      period: 'May 2022 — Feb 2024',
      description: 'Web engineering · Client applications · Internal tooling',
      achievements: [
        "Rebuilt DAAT's brand website and modernised its UI.",
        'Built and delivered client web projects from requirements to production.',
        'Built an internal project management tool on my own for task tracking and team collaboration.',
      ],
    },
    {
      title: 'Web Developer Intern',
      company: 'Madras Defence Academy',
      companyUrl: '',
      employmentType: 'Internship',
      period: 'Nov 2021 — Jan 2022',
      description: 'EdTech learning portal',
      achievements: [
        "Built the academy's learning portal in React, covering student onboarding, study material distribution and a student discussion forum.",
      ],
    },
    {
      title: 'Web Developer',
      company: 'ROOK',
      companyUrl: 'https://rookhq.com',
      employmentType: 'Part-time',
      period: 'Aug 2021 — May 2022',
      description: 'Web development · Client sites · Intern Jan – Aug 2021',
      achievements: [
        'Built and launched websites for ROOK and its clients using Python, Django, JavaScript and SQL.',
        'Rebuilt older brand site interfaces for better usability and load speed.',
      ],
    },
  ],
};

/* ------------------------------------------------------------- Projects ---- */

export const projects = [
  {
    id: 'notify',
    title: 'Notify',
    badge: 'Live',
    isLive: true,
    description:
      'One handle, every place you want to be reached. Connect browser, Slack, Discord, webhook and other endpoints, then send notifications from scripts, CI jobs or AI agents through a single HTTP API, Python SDK or MCP integration. Consent-first access control, group handles, quiet hours, interactive yes/no prompts, retries and delivery receipts, with a web inbox and Windows and Android apps.',
    tech: ['FastAPI', 'Python', 'React'],
    links: [{ label: 'one-notifi.vercel.app', url: 'https://one-notifi.vercel.app/' }],
  },
  {
    id: 'family-finance',
    title: 'Family Finance',
    badge: 'Live',
    isLive: true,
    description:
      'Shared household ledgers alongside private personal accounts, with Admin / Member / Viewer roles, budgets and category insights. Installable as a PWA.',
    tech: ['Node.js', 'React'],
    links: [
      { label: 'finance.abishek.in', url: 'https://finance.abishek.in' },
      { label: 'GitHub', url: 'https://github.com/abishekvp/family-finance' },
    ],
  },
  {
    id: 'grantbase',
    title: 'GrantBase',
    badge: 'Academic · SIH 2022 winner',
    isLive: false,
    description:
      "Collects research grant calls from several government portals, matches them to a researcher's field and sends deadline alerts.",
    tech: ['Django', 'BeautifulSoup'],
    links: [{ label: 'GitHub', url: 'https://github.com/abishekvp/SIH_DR715' }],
  },
  {
    id: 'oasis-automation',
    title: 'OASIS records automation',
    badge: 'Academic',
    isLive: false,
    description:
      "Reads student records from Excel, validates them and fills the college's OASIS portal automatically, replacing manual data entry.",
    tech: ['Django', 'Selenium', 'BeautifulSoup', 'Pandas'],
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/abishekvp/Web-Automation-Streamlining-OASIS-Web-Portal',
      },
    ],
  },
  {
    id: 'legaltech',
    title: 'LegalTech',
    badge: 'Academic',
    isLive: false,
    description:
      'Case-record management for lawyers, plus advocate search for clients based on past case history.',
    tech: ['Django', 'Selenium', 'SQL'],
    links: [{ label: 'GitHub', url: 'https://github.com/abishekvp/legaltech' }],
  },
];

/* --------------------------------------------------------------- Events ---- */

export const events = [
  {
    date: '26 Sep 2026',
    role: 'Guest Lecture',
    title: 'Multithreading & Collections: Building Scalable Concurrent Enterprise Systems',
    venue: 'Vel Tech High Tech Dr. Rangarajan Dr. Sakunthala Engineering College',
    host: 'Dept. of CSE (AI & ML) with Tekhne Club',
    place: 'Avadi, Chennai',
    description:
      'Guest lecture to 40 students on multithreading and concurrent collections in enterprise systems: thread pools, lock contention, race conditions, deadlock prevention, and choosing concurrent data structures.',
    images: [veltechLecture],
  },
  {
    date: '2026',
    role: 'Jury Member',
    title: 'Internal Hackathon 2026',
    venue: 'Rajalakshmi Institute of Technology',
    host: '',
    place: 'Chennai',
    description:
      'Jury member evaluating student engineering prototypes, system architecture, and execution feasibility.',
    images: [],
  },
  {
    date: '26 Feb 2024',
    role: 'Jury Member',
    title: 'Internal Hackathon 2024',
    venue: 'St. Joseph College of Engineering',
    host: '',
    place: 'Chennai',
    description:
      'Jury member reviewing technical pitches, validating prototype implementation, and providing architectural feedback.',
    images: [],
  },
  {
    date: 'Oct 2022 & Aug 2023',
    highlight: 'Two sessions',
    role: 'Peer Trainer',
    title: 'Basics of Web Development, UI/UX with Figma and Git',
    venue: 'Rajalakshmi Institute of Technology',
    host: '',
    place: 'Chennai',
    description:
      'Five-day workshop on web development basics, UI/UX with Figma and Git — conducted in two sessions: first for our own batch mates in October 2022, then again for juniors in August 2023.',
    link: 'https://lnkd.in/p/gPKqXUxs',
    images: [],
  },
  {
    date: '2022',
    role: 'National Winner',
    title: 'Smart India Hackathon 2022 (Senior Software Edition)',
    venue: 'Ministry of Education & AICTE, Govt. of India',
    host: '',
    place: '',
    highlight: 'Team 16185 - THE INEVITABLES',
    description:
      'National winner for GrantBase — an automated platform collecting research grant calls across government portals with domain matching and deadline alerts. Problem statement code: DR715. SIH 2022 Winner — Team 16185 - THE INEVITABLES.',
    images: [],
  },
];

/* ------------------------------------------------------------ Education ---- */

export const education = [
  {
    degree: 'B.E.',
    field: 'Computer Science and Engineering',
    institution: 'Rajalakshmi Institute of Technology',
    location: 'Chennai, India',
    period: '2020 — 2024',
    grade: 'CGPA 8.43',
  },
];

/* -------------------------------------------------------------- Contact ---- */

export const contact = {
  heading: "Let's",
  accent: 'talk',
  subtitle: 'Open to backend and security engineering roles.',
  intro:
    'Hiring for backend, platform or security engineering? Send a message, email me directly, or connect on LinkedIn.',
  formHeading: 'Send a message',
  formSubheading:
    'This form opens your email client with the message ready to send — no third-party service in between.',
  methods: [
    {
      name: 'Email',
      value: 'abirajvikram@gmail.com',
      link: 'mailto:abirajvikram@gmail.com',
      kind: 'email',
    },
    {
      name: 'LinkedIn',
      value: 'linkedin.com/in/abishek-v-p',
      link: 'https://www.linkedin.com/in/abishek-v-p/',
      kind: 'linkedin',
    },
    {
      name: 'GitHub',
      value: 'github.com/abishekvp',
      link: 'https://github.com/abishekvp',
      kind: 'github',
    },
  ],
};

/* ------------------------------------------------------------- Terminal ---- */

export const terminal = {
  badge: 'Interactive',
  heading: 'Developer',
  accent: 'terminal',
  subtitle: 'Prefer the command line? Explore the same content with a few commands.',
  welcomeSubtitle: 'Software Engineer at Securden · backend & security · open to new roles',
  user: 'abishek@portfolio',
  path: '~',
};

/* ----------------------------------------------------------------- Site ---- */

export const site = {
  role: 'Software Engineer · Backend & Security',
  description:
    'Software Engineer at Securden building identity, privileged access and CI/CD secrets tooling with Python, Django and PostgreSQL.',
  footerNote: 'Designed, built and maintained by Abishek.',
};
