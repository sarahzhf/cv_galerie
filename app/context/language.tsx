'use client'

import { createContext, useContext, useState, type ReactNode } from 'react'

type Lang = 'fr' | 'en'

const TRANSLATIONS: Record<string, Record<Lang, string>> = {
  // Card modal labels
  'Expérience Professionnelle': { fr: 'Expérience Professionnelle', en: 'Professional Experience' },
  'Parcours Académique':        { fr: 'Parcours Académique',        en: 'Academic Background' },
  'Projet Personnel':           { fr: 'Projet Personnel',           en: 'Personal Project' },
  'Missions & Réalisations':    { fr: 'Missions & Réalisations',    en: 'Missions & Achievements' },
  'Points clés':                { fr: 'Points clés',                en: 'Key Points' },
  'À propos du projet':         { fr: 'À propos du projet',         en: 'About the project' },
  'Aperçu du site':             { fr: 'Aperçu du site',             en: 'Site preview' },
  'ESC pour fermer':            { fr: 'ESC pour fermer',            en: 'ESC to close' },
  // Profile panel
  'Objectif':                   { fr: 'Objectif',                   en: 'Objective' },
  'Technique':                  { fr: 'Technique',                  en: 'Technical' },
  'Savoir-être':                { fr: 'Savoir-être',                en: 'Soft Skills' },
  'Contact':                    { fr: 'Contact',                    en: 'Contact' },
  'Compétences techniques':     { fr: 'Compétences techniques',     en: 'Technical Skills' },
  'Langues':                    { fr: 'Langues',                    en: 'Languages' },
  'Disponible sept. 2026':      { fr: 'Disponible sept. 2026',      en: 'Available Sept. 2026' },
  'Fermer ×':                   { fr: 'Fermer ×',                   en: 'Close ×' },
  // Navbar sections
  'Hall':                       { fr: 'Hall',                       en: 'Hall' },
  'Expérience Pro':             { fr: 'Expérience Pro',             en: 'Experience' },
  'Académique':                 { fr: 'Académique',                 en: 'Academic' },
  'Projets':                    { fr: 'Projets',                    en: 'Projects' },
  // Entrance
  'Entrer dans le musée':       { fr: 'Entrer dans le musée',       en: 'Enter the museum' },
  'Expériences':                { fr: 'Expériences',                en: 'Experiences' },
  'Formation':                  { fr: 'Formation',                  en: 'Education' },
  'Défilez pour explorer':      { fr: 'Défilez pour explorer',      en: 'Scroll to explore' },
  // Gallery 3D labels (Text meshes — strings used directly)
  'EXPÉRIENCE PROFESSIONNELLE': { fr: 'EXPÉRIENCE PROFESSIONNELLE', en: 'PROFESSIONAL EXPERIENCE' },
  'PARCOURS ACADÉMIQUE':        { fr: 'PARCOURS ACADÉMIQUE',        en: 'ACADEMIC BACKGROUND' },
  'PROJETS PERSONNELS':         { fr: 'PROJETS PERSONNELS',         en: 'PERSONAL PROJECTS' },
  'Disponible · Sept. 2026':    { fr: 'Disponible · Sept. 2026',    en: 'Available · Sept. 2026' },
  'CDI Data · IA · IT':         { fr: 'CDI Data · IA · IT',         en: 'Full-time Data · AI · IT' },
  'Data & IA · Disponible sept. 2026': {
    fr: 'Data & IA · Disponible sept. 2026',
    en: 'Data & AI · Available Sept. 2026',
  },
}

interface LanguageContextValue {
  lang: Lang
  setLang: (l: Lang) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'fr',
  setLang: () => {},
  t: (k) => k,
})

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('fr')

  const t = (key: string): string => {
    const entry = TRANSLATIONS[key]
    if (!entry) return key
    return entry[lang]
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}
