'use client'

import { useEffect, useState, useRef } from 'react'
import type { CardData } from './card-mesh'
import { useLanguage } from '../context/language'

interface Props {
  card: CardData
  onClose: () => void
}

export default function CardModal({ card, onClose }: Props) {
  const [visible, setVisible] = useState(false)
  const { t } = useLanguage()

  useEffect(() => {
    // Lock scroll position
    const savedY = window.scrollY
    const t = setTimeout(() => setVisible(true), 10)
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close() }
    window.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(t)
      window.removeEventListener('keydown', onKey)
      // Restore exact scroll position on unmount
      requestAnimationFrame(() => window.scrollTo(0, savedY))
    }
  }, [])

  const close = () => {
    setVisible(false)
    setTimeout(onClose, 300)
  }

  const isExp = !!card.company
  const isProjet = !!card.screenshots?.length
  const [activeImg, setActiveImg] = useState(0)

  return (
    <div
      onClick={close}
      style={{
        position: 'fixed', inset: 0, zIndex: 200,
        background: 'rgba(0,0,0,0.88)',
        backdropFilter: 'blur(12px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: 24,
        opacity: visible ? 1 : 0,
        transition: 'opacity 0.3s ease',
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          width: '100%', maxWidth: 860,
          background: 'linear-gradient(160deg, #0c0c18 0%, #08080e 100%)',
          border: `1px solid ${card.accent}44`,
          borderRadius: 4,
          overflow: 'auto',
          maxHeight: '90vh',
          transform: visible ? 'scale(1) translateY(0)' : 'scale(0.96) translateY(16px)',
          transition: 'transform 0.4s ease',
          boxShadow: `0 32px 80px rgba(0,0,0,0.9), 0 0 40px ${card.accent}22`,
        }}
      >
        {/* Top accent bar */}
        <div style={{ height: 3, background: `linear-gradient(90deg, transparent, ${card.accent}, transparent)` }} />

        {/* Header */}
        <div style={{ padding: '36px 44px 28px', borderBottom: `1px solid ${card.accent}22` }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <p style={{
                color: card.accent, fontSize: 11, letterSpacing: 4,
                textTransform: 'uppercase', fontFamily: 'system-ui', marginBottom: 12,
              }}>
                {isProjet ? t('Projet Personnel') : isExp ? t('Expérience Professionnelle') : t('Parcours Académique')}
              </p>

              {/* Logos */}
              {(card.logo || card.logoSecondary) && (
                <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 16 }}>
                  {card.logo && (
                    <div style={{
                      background: '#fff', borderRadius: 8, padding: '8px 14px',
                      display: 'flex', alignItems: 'center', height: 52,
                    }}>
                      <img src={card.logo} alt="logo" style={{ height: 36, maxWidth: 140, objectFit: 'contain' }} />
                    </div>
                  )}
                  {card.logoSecondary && (
                    <div style={{
                      background: '#fff', borderRadius: 8, padding: '8px 14px',
                      display: 'flex', alignItems: 'center', height: 52,
                    }}>
                      <img src={card.logoSecondary} alt="logo" style={{ height: 36, maxWidth: 140, objectFit: 'contain' }} />
                    </div>
                  )}
                </div>
              )}

              <h2 style={{ color: '#fff', fontSize: 38, fontWeight: 300, letterSpacing: 1, marginBottom: 6 }}>
                {card.company || card.school || card.title}
              </h2>

              {card.sub && (
                <p style={{ color: card.accent, fontSize: 15, fontFamily: 'system-ui', marginBottom: 6 }}>
                  {card.sub}
                </p>
              )}

              <p style={{ color: '#aaa', fontSize: 18, fontStyle: 'italic', marginBottom: 4 }}>
                {card.role || card.degree}
              </p>
              <p style={{ color: '#555', fontSize: 13, fontFamily: 'system-ui', letterSpacing: 1 }}>
                {card.period}
              </p>
            </div>

            <button
              onClick={close}
              style={{
                background: 'none', border: '1px solid #333', borderRadius: '50%',
                width: 40, height: 40, cursor: 'pointer', color: '#666',
                fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0, marginLeft: 24,
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = card.accent; e.currentTarget.style.color = card.accent }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = '#333'; e.currentTarget.style.color = '#666' }}
            >
              ×
            </button>
          </div>

          {/* Tags */}
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 20 }}>
            {card.tags.map(tag => (
              <span key={tag} style={{
                padding: '5px 14px',
                background: card.accent + '15',
                border: `1px solid ${card.accent}44`,
                borderRadius: 20,
                color: '#ccc', fontSize: 12, fontFamily: 'system-ui',
              }}>
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Body — missions/bullets */}
        <div style={{ padding: '32px 44px 40px' }}>
          <p style={{
            color: '#555', fontSize: 10, letterSpacing: 4,
            textTransform: 'uppercase', fontFamily: 'system-ui', marginBottom: 24,
          }}>
            {isProjet ? t('À propos du projet') : isExp ? t('Missions & Réalisations') : t('Points clés')}
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {card.bullets.map((b, i) => (
              <div key={i} style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                <div style={{
                  width: 6, height: 6, borderRadius: '50%',
                  background: card.accent, flexShrink: 0, marginTop: 8,
                }} />
                <p style={{
                  color: '#ccc', fontSize: 16, fontFamily: 'Georgia, serif',
                  lineHeight: 1.7,
                }}>
                  {b}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Screenshots gallery */}
        {card.screenshots && card.screenshots.length > 0 && (
          <div style={{ padding: '0 44px 32px' }}>
            <p style={{ color: '#555', fontSize: 10, letterSpacing: 4, textTransform: 'uppercase', fontFamily: 'system-ui', marginBottom: 16 }}>
              {t('Aperçu du site')}
            </p>
            {/* Main image */}
            <div style={{
              borderRadius: 6, overflow: 'hidden', border: `1px solid ${card.accent}33`, marginBottom: 10,
              background: '#000', display: 'flex', justifyContent: 'center', alignItems: 'center',
              maxHeight: 420,
            }}>
              <img
                src={card.screenshots[activeImg]}
                alt={`aperçu ${activeImg + 1}`}
                style={{ maxWidth: '100%', maxHeight: 420, objectFit: 'contain', display: 'block' }}
              />
            </div>
            {/* Thumbnails */}
            {card.screenshots.length > 1 && (
              <div style={{ display: 'flex', gap: 8 }}>
                {card.screenshots.map((src, i) => (
                  <div
                    key={i}
                    onClick={() => setActiveImg(i)}
                    style={{
                      flex: 1, borderRadius: 4, overflow: 'hidden', cursor: 'pointer',
                      border: `2px solid ${i === activeImg ? card.accent : 'transparent'}`,
                      transition: 'border-color 0.2s',
                      background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      height: 70,
                    }}
                  >
                    <img src={src} alt={`thumb ${i + 1}`} style={{ maxWidth: '100%', maxHeight: 70, objectFit: 'contain', display: 'block' }} />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Bottom accent */}
        <div style={{ height: 1, background: `linear-gradient(90deg, transparent, ${card.accent}33, transparent)` }} />
        <div style={{ padding: '14px 44px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <p style={{ color: '#333', fontSize: 11, fontFamily: 'system-ui', letterSpacing: 2 }}>
            SARAH ZAHAF · CV
          </p>
          <p style={{ color: '#333', fontSize: 11, fontFamily: 'system-ui', letterSpacing: 1 }}>
            {t('ESC pour fermer')}
          </p>
        </div>
      </div>
    </div>
  )
}
