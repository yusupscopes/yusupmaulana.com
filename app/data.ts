type Project = {
  name: string
  description: string
  link: string
  image: string
  tags: string[]
  id: string
}

type Role = {
  title: string
  start: string
  end: string
}

type WorkExperience = {
  company: string
  // Latest role first. More than one role shows a promotion.
  roles: Role[]
  start: string
  end: string
  link: string
  description: string
  highlights: string[]
  tags: string[]
  id: string
}

type BlogPost = {
  title: string
  description: string
  link: string
  uid: string
}

type SocialLink = {
  label: string
  link: string
}

export const PROJECTS: Project[] = [
  {
    name: 'Polka',
    description:
      'Create AI bots that each own a real cloud computer, with a shell, files and a desktop, and chat with them alone or in group chats where they hand work to each other.',
    link: 'https://github.com/yusupscopes/polka',
    image: '/screenshots/polka.png',
    tags: ['TypeScript', 'AI Agents', 'Multi-agent'],
    id: 'project1',
  },
  {
    name: 'Vireshot',
    description:
      'Build websites by chatting with AI. A coding agent writes a Next.js app in an isolated E2B cloud sandbox, with a live preview and the full source code in your browser.',
    link: 'https://github.com/yusupscopes/vireshot',
    image: '/screenshots/vireshot.png',
    tags: ['TypeScript', 'Next.js', 'AI'],
    id: 'project2',
  },
  {
    name: 'AvaMeet',
    description:
      'AI video meetings: agents with custom instructions join your calls as a live voice via OpenAI Realtime, then write summaries with timestamped notes.',
    link: 'https://github.com/yusupscopes/AvaMeet',
    image: '/screenshots/avameet.png',
    tags: ['TypeScript', 'Next.js', 'OpenAI Realtime'],
    id: 'project3',
  },
]

export const WORK_EXPERIENCE: WorkExperience[] = [
  {
    company: 'kinlife.ai',
    roles: [{ title: 'Software Engineer', start: 'Dec 2025', end: 'Present' }],
    start: 'Dec 2025',
    end: 'Present',
    link: 'https://kinlife.ai',
    description:
      'I own product engineering end to end: the web dashboard, the native Android and iOS apps, and the Node/TypeScript APIs behind all three, including auth, sessions and subscriptions. I work directly with the CEO and product lead on scope and priorities, and make the architecture and tooling calls.',
    highlights: [
      'Built the subscription and entitlement system on App Store Server Notifications. Access stays correct through renewals, cancellations, refunds and billing retries, with idempotent handling of duplicate and out-of-order events.',
    ],
    tags: [
      'TypeScript',
      'Node.js',
      'Next.js',
      'React',
      'Kotlin',
      'Swift',
      'StoreKit',
      'App Store Server Notifications',
      'REST APIs',
    ],
    id: 'work1',
  },
  {
    company: 'Kokatto',
    roles: [
      { title: 'Software Engineer II', start: 'Jul 2021', end: 'Dec 2025' },
      { title: 'Software Engineer I', start: 'Feb 2019', end: 'Jun 2021' },
    ],
    start: 'Feb 2019',
    end: 'Dec 2025',
    link: 'https://kokatto.com',
    description:
      'Backend and platform engineering for an omnichannel customer-messaging SaaS: channel integrations (WhatsApp, Telegram, LINE, Messenger, Instagram), a payment gateway layer over Stripe, Midtrans and Xendit, a ticketing system, an AI support chatbot, and CI/CD across every GitLab project.',
    highlights: [
      'Cut new-channel onboarding from about 2 weeks to 5 days by rebuilding the integrations on an adapter pattern with SQS FIFO queues.',
      'Cut the time to add a payment provider from 5 days to 1.',
      'Cut monthly bugs by 80% (15 to 3) by introducing Jest unit and integration tests.',
    ],
    tags: [
      'TypeScript',
      'Node.js',
      'AWS Lambda',
      'SQS',
      'Jest',
      'GitLab CI/CD',
      'Xendit',
      'LLM / Langflow',
    ],
    id: 'work2',
  },
]

export const BLOG_POSTS: BlogPost[] = []

export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'Github', link: 'https://github.com/yusupscopes' },
  { label: 'Twitter', link: 'https://twitter.com/yusupscopes' },
  { label: 'LinkedIn', link: 'https://www.linkedin.com/in/yusupwork' },
  { label: 'Instagram', link: 'https://www.instagram.com/yusupreads' },
]

export const EMAIL = 'hello@yusupmaulana.com'
