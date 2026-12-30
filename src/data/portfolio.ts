/**
 * Single source of truth for the site's content. Components never hard-code copy.
 */

export const profile = {
  name: 'Lê Quang Thịnh',
  nameInJapanese: 'レ・クアン・ティン',
  role: 'Full-stack and DevOps developer',
  city: 'Ho Chi Minh City',
  email: 'lethinh02411@gmail.com',
  phone: { label: '+84 915 955 629', href: 'tel:+84915955629' },
  linkedin: 'https://www.linkedin.com/in/l%C3%AA-th%E1%BB%8Bnh-b20342196/',
  github: 'https://github.com/Le-Quang-Thinh',
  cv: '/Le_Quang_Thinh_Senior_Frontend_Developer_CV.pdf'
}

export const site = {
  url: 'https://thinh-le-portfolio.vercel.app',
  title: 'Lê Quang Thịnh, full-stack and DevOps developer',
  description:
    'Full-stack and DevOps developer in Ho Chi Minh City. Game servers and APIs at G4M, and before that Smart TV apps, streaming websites and a CMS at Youthdev.'
}

export interface Episode {
  title: string
  period: string
  /** What was done, in full. A group without a label shows only its lines. */
  work: { label?: string; items: string[] }[]
  stack: string[]
}

/** Newest first. The episode number is counted from the end of the list, so the first job is episode 1. */
export const experience: Episode[] = [
  {
    title: 'G4M',
    period: 'Full-stack Developer, Jul 2026 to now',
    work: [
      {
        items: [
          'Manage the servers the games run on',
          'Build the API applications behind the games',
          'Run player gift campaigns through Facebook’s developer platform'
        ]
      }
    ],
    stack: ['Nginx', 'Docker', 'PHP', 'Node.js', 'SQL']
  },
  {
    title: 'Senior Frontend Developer, Youthdev',
    period: 'Apr 2022 to Jul 2026, Smart TV and OTT',
    work: [
      {
        label: 'Smart TV',
        items: [
          'Co-architected 4 Smart TV apps from scratch with one other developer, published to the LG, Samsung and VIZIO TV stores (.ipk/.wgt)',
          'Extended 2 apps (Amasian, LG Channels Vietnam) to hotel TVs through the LG ProCentric system, covering both consumer and hospitality deployment',
          'Integrated DRM (Widevine, FairPlay), HLS/DASH adaptive streaming, and the Google Cast SDK for Chromecast',
          'Designed a 10-foot UI with smooth remote and keyboard navigation across all platforms'
        ]
      },
      {
        label: 'Performance',
        items: [
          'Cut bundle size by over 80% (80 MB to about 12 MB) with code splitting, tree shaking and dead code elimination',
          'Resolved critical memory leaks and rendering bottlenecks on legacy Smart TVs (Chrome 38+) using ES5 transpilation and polyfills',
          'Integrated video analytics: KCPA, Firebase, Mux and Google Analytics'
        ]
      }
    ],
    stack: ['React', 'TypeScript', 'LG webOS', 'Samsung Tizen', 'VIZIO', 'HLS/DASH', 'DRM', 'Mux', 'Firebase', 'Chromecast']
  },
  {
    title: 'Front-End Developer, Youthdev',
    period: 'Feb 2020 to Apr 2022, web platform and CMS',
    work: [
      {
        label: 'Web and CMS',
        items: [
          'Built all web products from scratch as the initial sole developer; onboarded a new team member after 3 months and continued as primary contributor',
          'Developed 4 multi-tenant OTT web platforms (OnDemandViet, SCTV Online, Muchomas, Illuon) with a shared codebase and SSR (Express, Node.js) for SEO',
          'Built the CMS dashboard (React-Admin, TypeScript, Styled Components, MUI) with multi-tenant RBAC, S3 multipart video upload and live schedule management'
        ]
      },
      {
        label: 'Integrations and quality',
        items: [
          'Integrated 3 payment gateways (Stripe, PayPal, MoMo) with subscription billing and upgrade/downgrade flows',
          'Configured DRM, OneSignal push notifications, Firebase, Mux, Google Analytics and Google DFP ad serving',
          'Built the Cypress E2E test suite, set up GitLab CI/CD and Docker pipelines, and mentored 1 junior developer'
        ]
      }
    ],
    stack: ['React-Admin', 'TypeScript', 'MUI', 'Node.js', 'Express', 'SSR', 'Stripe', 'PayPal', 'MoMo', 'Cypress', 'Docker', 'AWS S3']
  },
  {
    title: 'Trainee, then junior full-stack, Youthdev',
    period: 'Jun 2019 to Feb 2020, internal e-learning platform',
    work: [
      {
        items: [
          'Built Pi Project, an internal e-learning platform with slide-based courses, flashcards and audio course playback',
          'Handled both back-end (Laravel API, database design) and front-end (HTML, CSS, JavaScript UI), building a full-stack foundation',
          'Kept supporting the system and adding urgent features during later roles'
        ]
      }
    ],
    stack: ['Laravel', 'PHP', 'JavaScript', 'MySQL', 'HTML', 'CSS']
  }
]

export const education = 'Degree in Information Technology, Tây Nguyên University, 2014 to 2019'

export const tvApps = {
  title: 'Smart TV apps',
  description:
    'Four apps built from scratch with one other developer and published in the LG, Samsung and VIZIO stores. Amasian TV and LG Channels Vietnam also run on hotel TVs.',
  names: ['OnDemandKorea', 'SCTV Online', 'Amasian TV', 'LG Channels Vietnam'],
  bundle: {
    beforeMb: 80,
    afterMb: 12,
    description:
      'The app bundle after I cut it down, light enough for older TVs running Chrome 38.'
  }
}

export const websites = {
  title: 'Streaming websites',
  description:
    'One shared codebase, server-rendered, with subscriptions paid through Stripe, PayPal and MoMo. I was the only developer for the first three months.',
  names: ['OnDemandViet', 'SCTV Online', 'Illuon', 'Muchomas']
}

export const otherProjects = [
  {
    title: 'Content management system',
    description:
      'Built from scratch as the sole front-end developer: permissions per tenant and role, large video uploads to S3 with live progress, broadcast schedules, subscription plans, and reusable modules for videos, series and episodes.'
  },
  {
    title: 'Chromecast apps',
    description:
      'Receiver apps on the Google Cast SDK, with playback kept in sync between sender and TV, session resume and error recovery, protected HLS streams and KCPA tracking.'
  },
  {
    title: 'E-learning platform',
    description:
      'An internal Laravel product with slide courses, flashcards and audio lessons.'
  }
]

export const skills = [
  { group: 'Frontend', items: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'Redux', 'Context API', 'XState', 'HTML5', 'CSS3/SCSS', 'Tailwind CSS', 'MUI', 'Styled Components', 'React-Admin'] },
  { group: 'Backend', items: ['Node.js', 'Express', 'PHP', 'Laravel', 'MySQL'] },
  { group: 'DevOps and tools', items: ['Nginx', 'Docker', 'GitLab CI/CD', 'AWS S3', 'CloudFront', 'Vercel', 'Git', 'Webpack', 'Babel', 'Claude AI'] },
  { group: 'TV and video', items: ['LG webOS', 'Samsung Tizen', 'VIZIO SmartCast', 'Google Cast SDK', '10-foot UI', 'HLS/DASH', 'DRM (Widevine, FairPlay)', 'Mux', 'KCPA'] },
  { group: 'Integrations', items: ['Stripe', 'PayPal', 'MoMo', 'Firebase', 'OneSignal', 'Google Analytics/GTM', 'DFP Ads'] },
  { group: 'Testing', items: ['Cypress E2E', 'Jest', 'Chrome Lighthouse'] }
]

/* ---------- /memory-archive ---------- */

export type MemoryAccent = 'cyan' | 'magenta' | 'amber' | 'lime' | 'violet'

export interface MemoryChapter {
  id: string
  index: string
  title: string
  banner: string
  date: string
  description: string
  image: string
  accent: MemoryAccent
}

export const memoryArchive: MemoryChapter[] = [
  {
    id: 'chapter-01',
    index: '01',
    title: 'ECHO OF THE STARLIGHT VOW',
    banner: 'INTO THE MEMORY PROGRAM',
    date: '2099.04.30',
    description:
      'A fragmented dream surfaces from the archive — twin moons over a silent terminal, a promise spoken in a language no one remembers. The signal is clear; the meaning is not.',
    image: '/images/memory/01.jpg',
    accent: 'cyan'
  },
  {
    id: 'chapter-02',
    index: '02',
    title: 'NEON GHOSTS OF SECTOR ZERO',
    banner: 'INTO THE MEMORY PROGRAM',
    date: '2099.05.18',
    description:
      'Recovery agents drift through abandoned corridors of the lower city. Each footstep echoes against rain-slick chrome; each glance summons a face that should not still be smiling.',
    image: '/images/memory/02.jpg',
    accent: 'magenta'
  },
  {
    id: 'chapter-03',
    index: '03',
    title: 'CROWN OF THE SUNSET ENGINE',
    banner: 'INTO THE MEMORY PROGRAM',
    date: '2099.07.02',
    description:
      'High atop the eastern spire, the engine awakens. Its halo paints the dusk in gold — and within the light, the operator finds a memory that was never theirs.',
    image: '/images/memory/03.jpg',
    accent: 'amber'
  },
  {
    id: 'chapter-04',
    index: '04',
    title: 'SILENT BLOOM PROTOCOL',
    banner: 'INTO THE MEMORY PROGRAM',
    date: '2099.08.21',
    description:
      'The greenhouse below the surface answers only to a heartbeat. When she places her palm on the glass, the entire colony begins to sing — softly, then all at once.',
    image: '/images/memory/04.jpg',
    accent: 'lime'
  },
  {
    id: 'chapter-05',
    index: '05',
    title: 'AURORA OF THE FORGOTTEN COURT',
    banner: 'INTO THE MEMORY PROGRAM',
    date: '2099.10.09',
    description:
      'A coronation lost between timelines — banners that never fell, an empress crowned by static. The archive cannot say if she ever existed, only that she still waits.',
    image: '/images/memory/05.jpg',
    accent: 'violet'
  }
]
