export const PROFIL = {
  name: 'Sarah Zahaf',
  title: 'Data & IA / Disponible sept. 2026',
  subtitle: 'Albert School × Mines Paris/PSL',
  objectif: 'Je cherche un environnement où la data crée de la valeur réelle : Data Analyst, BI, ou Product Data dans un contexte innovant. Disponible CDI, fin août/sept. 2026',
  contact: { email: 'sarah.zahaf16@gmail.com', phone: '+33 7 66 03 15 26' },
  langues: ['Français : natif', 'Anglais : courant', 'Espagnol : intermédiaire', 'Arabe : intermédiaire', 'Coréen : débutant'],
}

export const EXPERIENCES = [
  {
    id: 'setec',
    company: 'SETEC TPI',
    logo: '/logos/setec.png',
    role: 'Data Analyst - Alternance',
    period: 'Sept 2024 - Juil 2026',
    color: '#1a4a8a',
    accent: '#4a8fd4',
    tags: ['Python · ETL', 'Power BI / DAX', 'DataLake', 'MLOps', 'SQL'],
    bullets: [
      'Pipelines ETL Python multi-sources automatisés',
      'Dashboards Power BI adoptés par les équipes métiers',
      'Architecture DataLake 3 environnements (dev/test/prod)',
      'Industrialisation analytique & documentation MLOps',
    ],
  },
  {
    id: 'actheos',
    company: 'ACTHEOS',
    logo: '/logos/actheos.png',
    role: 'Audit Financier - Alternance',
    period: 'Déc 2023 - Juil 2024',
    color: '#4a1a8a',
    accent: '#9a60e0',
    tags: ['Audit financier', 'Conformité', 'Excel', 'Analyse de données'],
    bullets: [
      'Audits complets et fiabilité des informations financières',
      'Contrôle de conformité réglementaire',
      'Visualisation et analyse de données financières (Excel)',
      'Livrables remis dans les délais',
    ],
  },
  {
    id: 'ayn',
    company: 'AYN Agency',
    logo: '/logos/ayn.png',
    role: 'Attachée Commerciale - Stage',
    period: 'Juin - Août 2023',
    color: '#6a2a0a',
    accent: '#e07a30',
    tags: ['Data Mining', 'Analyse marché', 'Prospection', 'Excel'],
    bullets: [
      'Data mining & statistiques de marché',
      'Analyse concurrentielle & planification stratégique',
      'Base de données prospects structurée',
      'Reporting de performance Excel',
    ],
  },
]

export const FORMATIONS = [
  {
    id: 'albert',
    school: 'Albert School / Les Mines PSL',
    logo: '/logos/albert.png',
    logoSecondary: '/logos/mines.png',
    sub: 'Double cursus',
    degree: 'MSc Data & IA for Finance',
    period: '2024 - 2026',
    color: '#1a5a3a',
    accent: '#40c080',
    tags: ['ML · Deep Learning', 'MLOps', 'Python / SQL', 'Finance / Valuation', 'Docker / Snowflake'],
    bullets: [
      'Alternance 4j entreprise / 1j école, cours en anglais',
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
    degree: 'Licence CCAF : Comptabilité, Contrôle, Audit & Finance',
    period: '2021 - 2024',
    color: '#1a3a7a',
    accent: '#4a80d4',
    tags: ['Comptabilité', 'Audit', 'SQL / Excel', 'Marketing', 'Statistiques'],
    bullets: [
      'L3 : Comptabilité financière, contrôle de gestion, analyse financière',
      'Gazette IAE Rouen : rédaction & veille financière',
      'SQL, Excel avancé, outils digitaux & performance',
    ],
  },
  {
    id: 'Erasmus',
    school: 'Universidad Rey Juan Carlos',
    logo: '/logos/urjc.png',
    sub: 'Madrid · Erasmus',
    degree: 'Exchange - English track',
    period: 'Janv - Juil 2023',
    color: '#7a1a1a',
    accent: '#e04040',
    tags: ['Computer Science', 'Marketing', 'Production Mgmt', 'Espagnol'],
    bullets: [
      'Immersion internationale complète en anglais',
      'Computer Science & Information Systems',
      'Marketing & communication commerciale',
    ],
  },
]

export const PROJETS = [
  {
    id: 'atelier-lumiere',
    title: 'Atelier Lumière',
    sub: 'Projet personnel - En cours',
    description: 'Galerie d\'art virtuelle 3D',
    period: '2025 - présent',
    color: '#1a1208',
    accent: '#c8a84b',
    tags: ['Next.js', 'React Three Fiber', 'Three.js', 'TypeScript', 'E-commerce'],
    bullets: [
      'Galerie 3D pour exposer et vendre mes peintures & dessins',
      'Navigation scroll-driven dans un espace muséal virtuel',
      'Système de commandes sur mesure et tirages d\'art'
    ],
    screenshots: ['/projets/atelier1.png', '/projets/atelier2.png', '/projets/atelier3.png'],
  },
  {
    id: 'whispho',
    title: 'Whispho',
    sub: 'Projet personnel · En cours',
    description: 'App de retranscription audio intelligente',
    period: '2025 - présent',
    color: '#08121a',
    accent: '#4a9eff',
    tags: ['IA / LLM', 'Next.js', 'TypeScript', 'Whisper API', 'Mobile'],
    bullets: [
      'Retranscription audio → texte avec résumé et analyse des objectifs (comptes rendus, réunions)',
      'Mode Étudiant : import de cours PDF reformatés en carnets clairs et bien expliqués',
      'Génération d\'exercices personnalisés en lien avec le cours via IA',
      'Chat avec l\'IA pour échanger et approfondir les notions du cours',
    ],
    screenshots: ['/projets/whispho1.png'],
  },
]

export const COMPETENCES_TECH = [
  { name: 'Power BI / DAX / Power Query', level: 90 },
  { name: 'Python / pandas / ETL', level: 85 },
  { name: 'SQL & modélisation', level: 80 },
  { name: 'Microsoft Office 365 (Word, Excel, PowerPoint)', level: 90 },
  { name: 'TypeScript (React, Next.js)', level: 75 },
  { name: 'Machine Learning / MLOps', level: 70 },
  { name: 'Git / Docker / Snowflake', level: 70 },
  { name: 'API REST / automatisation', level: 75 },
]

export const COMPETENCES_SOFT = [
  { name: 'Rigueur analytique', level: 85 },
  { name: 'Communication transverse', level: 90 },
  { name: 'Adaptabilité', level: 98 },
  { name: 'Créativité & initiative', level: 85 },
  { name: 'Travail en équipe', level: 90 },
  { name: 'Autonomie', level: 85 },
]
