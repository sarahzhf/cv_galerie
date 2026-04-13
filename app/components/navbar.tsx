'use client'

import { useLanguage } from '../context/language'

interface Props { scrollProgress: number }

const SECTION_KEYS = [
  { key: 'Hall',           start: 0    },
  { key: 'Expérience Pro', start: 0.2  },
  { key: 'Académique',     start: 0.6  },
  { key: 'Projets',        start: 0.85 },
]

export default function Navbar({ scrollProgress }: Props) {
  const { lang, setLang, t } = useLanguage()

  const active = SECTION_KEYS.reduce((acc, s, i) =>
    scrollProgress >= s.start ? i : acc, 0)

  const scrollTo = (p: number) => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight
    window.scrollTo({ top: p * docHeight, behavior: 'smooth' })
  }

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 60,
      padding: '0 28px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      height: 64,
      background: 'linear-gradient(to bottom, rgba(4,4,8,0.95), transparent)',
      backdropFilter: 'blur(8px)',
    }}>
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <span style={{
          color: '#c8a84b', fontSize: 20, fontFamily: 'Georgia, serif', letterSpacing: 3,
          fontWeight: 400,
        }}>
          SARAH ZAHAF
        </span>
        <span style={{ width: 1, height: 16, background: '#c8a84b44' }} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <span style={{ color: '#666', fontSize: 11, fontFamily: 'system-ui', letterSpacing: 2, textTransform: 'uppercase', whiteSpace: 'nowrap' }}>Data & IA</span>
          <button
            onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}
            style={{
              alignSelf: 'flex-start',
              padding: '1px 7px',
              background: 'none',
              border: '1px solid #c8a84b55',
              borderRadius: 20,
              color: '#c8a84b',
              fontSize: 9, fontFamily: 'system-ui', letterSpacing: 2,
              cursor: 'pointer', transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = '#c8a84b18' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'none' }}
          >
            {lang === 'fr' ? 'FR · EN' : 'EN · FR'}
          </button>
          <span style={{ color: '#4a4a4a', fontSize: 9, fontFamily: 'system-ui', letterSpacing: 1, whiteSpace: 'nowrap' }}>{t('Disponible sept. 2026')}</span>
        </div>
      </div>

      {/* Section nav */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginRight: 140 }}>
        {SECTION_KEYS.map((s, i) => (
          <button
            key={s.key}
            onClick={() => scrollTo(s.start)}
            style={{
              padding: '6px 16px',
              background: active === i ? '#c8a84b15' : 'none',
              border: active === i ? '1px solid #c8a84b55' : '1px solid transparent',
              borderRadius: 20,
              color: active === i ? '#c8a84b' : '#555',
              fontSize: 12, fontFamily: 'system-ui', letterSpacing: 1,
              cursor: 'pointer', transition: 'all 0.3s',
            }}
            onMouseEnter={e => { if (active !== i) e.currentTarget.style.color = '#aaa' }}
            onMouseLeave={e => { if (active !== i) e.currentTarget.style.color = '#555' }}
          >
            {t(s.key)}
          </button>
        ))}

      </div>

      {/* Progress bar */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 1, background: '#111' }}>
        <div style={{
          height: '100%', width: `${scrollProgress * 100}%`,
          background: 'linear-gradient(90deg, #c8a84b44, #c8a84b)',
          transition: 'width 0.1s',
        }} />
      </div>
    </nav>
  )
}
