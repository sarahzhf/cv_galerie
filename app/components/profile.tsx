'use client'

import { useState } from 'react'
import { COMPETENCES_TECH, COMPETENCES_SOFT, PROFIL } from '../data/cv'
import { COMPETENCES_SOFT_EN, PROFIL_EN } from '../data/cv.en'
import { useLanguage } from '../context/language'

function SkillBar({ name, level, color }: { name: string; level: number; color: string }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
        <span style={{ color: '#ccc', fontSize: 13, fontFamily: 'system-ui' }}>{name}</span>
        <span style={{ color: color, fontSize: 12, fontFamily: 'monospace' }}>{level}%</span>
      </div>
      <div style={{ height: 4, background: '#222', borderRadius: 2, overflow: 'hidden' }}>
        <div style={{
          height: '100%', width: `${level}%`, borderRadius: 2,
          background: `linear-gradient(90deg, ${color}88, ${color})`,
          transition: 'width 1s ease',
        }} />
      </div>
    </div>
  )
}

export default function ProfileButton() {
  const [open, setOpen] = useState(false)
  const [tab, setTab] = useState<'tech' | 'soft' | 'contact'>('tech')
  const { lang, t } = useLanguage()

  const profil = lang === 'en' ? PROFIL_EN : PROFIL
  const softSkills = lang === 'en' ? COMPETENCES_SOFT_EN : COMPETENCES_SOFT

  return (
    <>
      {/* Profile avatar button */}
      <button
        onClick={() => setOpen(v => !v)}
        style={{
          position: 'fixed', top: 24, right: 28, zIndex: 80,
          width: 62, height: 62, borderRadius: '50%',
          background: 'linear-gradient(135deg, #1a1a2e, #16213e)',
          border: '2px solid #c8a84b',
          cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          animation: 'pulse-gold 2.4s infinite',
          boxShadow: '0 0 20px rgba(200,168,75,0.25)',
          transition: 'transform 0.2s',
        }}
        onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.08)')}
        onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
      >
        <span style={{
          color: '#c8a84b', fontSize: 19, fontWeight: 700,
          fontFamily: 'Georgia, serif', letterSpacing: 0.5,
        }}>
          SZ
        </span>
      </button>

      {/* Skills panel */}
      {open && (
        <>
          {/* Backdrop */}
          <div
            onClick={() => setOpen(false)}
            style={{ position: 'fixed', inset: 0, zIndex: 70, background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(2px)' }}
          />

          <div style={{
            position: 'fixed', top: 0, right: 0, bottom: 0, zIndex: 75,
            width: 380, background: 'rgba(8,8,16,0.97)',
            borderLeft: '1px solid #c8a84b33',
            backdropFilter: 'blur(24px)',
            display: 'flex', flexDirection: 'column',
            animation: 'slideIn 0.3s ease',
            boxShadow: '-8px 0 40px rgba(0,0,0,0.8)',
            overflowY: 'auto',
          }}>
            {/* Header */}
            <div style={{ padding: '36px 28px 24px', borderBottom: '1px solid #c8a84b22' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
                <div style={{
                  width: 56, height: 56, borderRadius: '50%',
                  background: 'linear-gradient(135deg, #1a1a2e, #16213e)',
                  border: '2px solid #c8a84b',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <span style={{ color: '#c8a84b', fontSize: 20, fontFamily: 'Georgia, serif', fontWeight: 700 }}>SZ</span>
                </div>
                <div>
                  <p style={{ color: '#fff', fontSize: 18, fontFamily: 'Georgia, serif', marginBottom: 2 }}>{profil.name}</p>
                  <p style={{ color: '#c8a84b', fontSize: 12, fontFamily: 'system-ui', letterSpacing: 1 }}>Data & IA</p>
                  <p style={{ color: '#666', fontSize: 11, fontFamily: 'system-ui', letterSpacing: 0.5, marginTop: 2 }}>{t('Disponible sept. 2026')}</p>
                </div>
              </div>

              <div style={{
                background: '#c8a84b11', border: '1px solid #c8a84b33',
                borderRadius: 8, padding: '10px 14px',
              }}>
                <p style={{ color: '#c8a84b', fontSize: 11, fontFamily: 'system-ui', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 4 }}>
                  {t('Objectif')}
                </p>
                <p style={{ color: '#aaa', fontSize: 13, fontFamily: 'system-ui', lineHeight: 1.5 }}>{profil.objectif}</p>
              </div>
            </div>

            {/* Tabs */}
            <div style={{ display: 'flex', borderBottom: '1px solid #c8a84b22' }}>
              {(['tech', 'soft', 'contact'] as const).map(tabKey => (
                <button
                  key={tabKey}
                  onClick={() => setTab(tabKey)}
                  style={{
                    flex: 1, padding: '14px 8px',
                    background: 'none', border: 'none', cursor: 'pointer',
                    color: tab === tabKey ? '#c8a84b' : '#555',
                    fontSize: 11, fontFamily: 'system-ui', letterSpacing: 2,
                    textTransform: 'uppercase',
                    borderBottom: tab === tabKey ? '2px solid #c8a84b' : '2px solid transparent',
                    transition: 'all 0.2s',
                  }}
                >
                  {tabKey === 'tech' ? t('Technique') : tabKey === 'soft' ? t('Savoir-être') : t('Contact')}
                </button>
              ))}
            </div>

            {/* Content */}
            <div style={{ padding: '24px 28px', flex: 1 }}>
              {tab === 'tech' && (
                <>
                  <p style={{ color: '#555', fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', marginBottom: 20, fontFamily: 'system-ui' }}>
                    {t('Compétences techniques')}
                  </p>
                  {COMPETENCES_TECH.map(s => (
                    <SkillBar key={s.name} name={s.name} level={s.level} color="#4a8fd4" />
                  ))}
                </>
              )}

              {tab === 'soft' && (
                <>
                  <p style={{ color: '#555', fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', marginBottom: 20, fontFamily: 'system-ui' }}>
                    {t('Savoir-être')}
                  </p>
                  {softSkills.map(s => (
                    <SkillBar key={s.name} name={s.name} level={s.level} color="#c8a84b" />
                  ))}
                  <div style={{ marginTop: 24, borderTop: '1px solid #222', paddingTop: 20 }}>
                    <p style={{ color: '#555', fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', marginBottom: 14, fontFamily: 'system-ui' }}>
                      {t('Langues')}
                    </p>
                    {profil.langues.map(l => (
                      <p key={l} style={{ color: '#888', fontSize: 13, fontFamily: 'system-ui', marginBottom: 8 }}>▸ {l}</p>
                    ))}
                  </div>
                </>
              )}

              {tab === 'contact' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <p style={{ color: '#555', fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', marginBottom: 4, fontFamily: 'system-ui' }}>
                    {t('Contact')}
                  </p>
                  {[
                    { label: 'Email', value: profil.contact.email, href: `mailto:${profil.contact.email}` },
                    { label: lang === 'en' ? 'Phone' : 'Téléphone', value: profil.contact.phone, href: `tel:${profil.contact.phone}` },
                  ].map(c => (
                    <a
                      key={c.label}
                      href={c.href}
                      style={{
                        display: 'block',
                        background: '#c8a84b11', border: '1px solid #c8a84b33',
                        borderRadius: 8, padding: '14px 16px',
                        textDecoration: 'none', transition: 'border-color 0.2s',
                      }}
                      onMouseEnter={e => (e.currentTarget.style.borderColor = '#c8a84b')}
                      onMouseLeave={e => (e.currentTarget.style.borderColor = '#c8a84b33')}
                    >
                      <p style={{ color: '#666', fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', fontFamily: 'system-ui', marginBottom: 4 }}>{c.label}</p>
                      <p style={{ color: '#c8a84b', fontSize: 14, fontFamily: 'system-ui' }}>{c.value}</p>
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Close */}
            <button
              onClick={() => setOpen(false)}
              style={{
                margin: '0 28px 28px', padding: '12px',
                background: 'none', border: '1px solid #333',
                borderRadius: 6, color: '#555', fontSize: 11,
                fontFamily: 'system-ui', letterSpacing: 2,
                textTransform: 'uppercase', cursor: 'pointer',
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#c8a84b'; e.currentTarget.style.color = '#c8a84b' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = '#333'; e.currentTarget.style.color = '#555' }}
            >
              {t('Fermer ×')}
            </button>
          </div>
        </>
      )}

      <style>{`
        @keyframes slideIn {
          from { transform: translateX(100%); opacity: 0; }
          to   { transform: translateX(0);    opacity: 1; }
        }
      `}</style>
    </>
  )
}
