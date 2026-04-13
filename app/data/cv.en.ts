// English translations of all CV content.
// Structure mirrors cv.ts — company/school names are kept identical.

export const PROFIL_EN = {
  name: 'Sarah Zahaf',
  title: 'Data & AI / Available Sept. 2026',
  subtitle: 'Albert School × Mines Paris/PSL',
  objectif:
    'I am looking for an environment where data creates real value: Data Analyst, BI, or Product Data in an innovative context. Available for a permanent position from late August / September 2026.',
  contact: { email: 'sarah.zahaf16@gmail.com', phone: '+33 7 66 03 15 26' },
  langues: ['French: native', 'English: fluent', 'Spanish: intermediate', 'Arabic: intermediate', 'Korean: beginner'],
}

export const EXPERIENCES_EN = [
  {
    id: 'setec',
    company: 'SETEC TPI',
    logo: '/logos/setec.png',
    role: 'Data Analyst - Apprenticeship',
    period: 'Sept 2024 - Jul 2026',
    color: '#1a4a8a',
    accent: '#4a8fd4',
    tags: ['Python · ETL', 'Power BI / DAX', 'DataLake', 'MLOps', 'SQL'],
    bullets: [
      'Automated multi-source Python ETL pipelines',
      'Power BI dashboards adopted by business teams',
      'DataLake architecture across 3 environments (dev/test/prod)',
      'Analytical industrialisation & MLOps documentation',
    ],
  },
  {
    id: 'actheos',
    company: 'ACTHEOS',
    logo: '/logos/actheos.png',
    role: 'Financial Audit - Apprenticeship',
    period: 'Dec 2023 - Jul 2024',
    color: '#4a1a8a',
    accent: '#9a60e0',
    tags: ['Financial Audit', 'Compliance', 'Excel', 'Data Analysis'],
    bullets: [
      'Full audits and reliability of financial information',
      'Regulatory compliance control',
      'Financial data visualisation and analysis (Excel)',
      'Deliverables submitted on time',
    ],
  },
  {
    id: 'ayn',
    company: 'AYN Agency',
    logo: '/logos/ayn.png',
    role: 'Sales Representative - Internship',
    period: 'Jun - Aug 2023',
    color: '#6a2a0a',
    accent: '#e07a30',
    tags: ['Data Mining', 'Market Analysis', 'Prospecting', 'Excel'],
    bullets: [
      'Data mining & market statistics',
      'Competitive analysis & strategic planning',
      'Structured prospect database',
      'Excel performance reporting',
    ],
  },
]

export const FORMATIONS_EN = [
  {
    id: 'albert',
    school: 'Albert School / Les Mines PSL',
    logo: '/logos/albert.png',
    logoSecondary: '/logos/mines.png',
    sub: 'Double programme',
    degree: 'MSc Data & AI for Finance',
    period: '2024 - 2026',
    color: '#1a5a3a',
    accent: '#40c080',
    tags: ['ML · Deep Learning', 'MLOps', 'Python / SQL', 'Finance / Valuation', 'Docker / Snowflake'],
    bullets: [
      'Apprenticeship 4 days company / 1 day school, courses in English',
      'Statistics, Machine Learning, Deep Learning',
      'Corporate & Market Finance, Valuation & Modeling',
      'Designing Agentic Systems, MLOps',
    ],
  },
  {
    id: 'iae',
    school: 'IAE Rouen',
    logo: '/logos/iae.png',
    sub: '',
    degree: 'Bachelor CCAF: Accounting, Control, Audit & Finance',
    period: '2021 - 2024',
    color: '#1a3a7a',
    accent: '#4a80d4',
    tags: ['Accounting', 'Audit', 'SQL / Excel', 'Marketing', 'Statistics'],
    bullets: [
      'Year 3: Financial accounting, management control, financial analysis',
      'IAE Rouen Gazette: writing & financial monitoring',
      'SQL, advanced Excel, digital tools & performance',
    ],
  },
  {
    id: 'Erasmus',
    school: 'Universidad Rey Juan Carlos',
    logo: '/logos/urjc.png',
    sub: 'Madrid · Erasmus',
    degree: 'Exchange - English track',
    period: 'Jan - Jul 2023',
    color: '#7a1a1a',
    accent: '#e04040',
    tags: ['Computer Science', 'Marketing', 'Production Mgmt', 'Spanish'],
    bullets: [
      'Full international immersion in English',
      'Computer Science & Information Systems',
      'Marketing & business communication',
    ],
  },
]

export const PROJETS_EN = [
  {
    id: 'atelier-lumiere',
    title: 'Atelier Lumière',
    sub: 'Personal project - Ongoing',
    description: '3D virtual art gallery',
    period: '2025 - present',
    color: '#1a1208',
    accent: '#c8a84b',
    tags: ['Next.js', 'React Three Fiber', 'Three.js', 'TypeScript', 'E-commerce'],
    bullets: [
      '3D gallery to exhibit and sell my paintings & drawings',
      'Scroll-driven navigation through a virtual museum space',
      'Custom order system and art prints',
    ],
    screenshots: ['/projets/atelier1.png', '/projets/atelier2.png', '/projets/atelier3.png'],
  },
  {
    id: 'whispho',
    title: 'Whispho',
    sub: 'Personal project · Ongoing',
    description: 'Intelligent audio transcription app',
    period: '2025 - present',
    color: '#08121a',
    accent: '#4a9eff',
    tags: ['AI / LLM', 'Next.js', 'TypeScript', 'Whisper API', 'Mobile'],
    bullets: [
      'Audio → text transcription with summary and objective analysis (meeting notes, meetings)',
      'Student Mode: import PDF course notes reformatted into clear, well-explained notebooks',
      'AI-generated personalised exercises based on course content',
      'Chat with AI to discuss and deepen course concepts',
    ],
    screenshots: ['/projets/whispho1.png'],
  },
]

export const COMPETENCES_SOFT_EN = [
  { name: 'Analytical rigour', level: 85 },
  { name: 'Cross-functional communication', level: 90 },
  { name: 'Adaptability', level: 98 },
  { name: 'Creativity & initiative', level: 85 },
  { name: 'Teamwork', level: 90 },
  { name: 'Autonomy', level: 85 },
]
