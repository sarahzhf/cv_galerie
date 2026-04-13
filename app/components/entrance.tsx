'use client'

import { useState, useEffect } from 'react'
import { useLanguage } from '../context/language'

interface Props { onComplete: () => void }

export default function Entrance({ onComplete }: Props) {
  const [step, setStep] = useState(0)
  const [ready, setReady] = useState(false)
  const { lang, t } = useLanguage()

  useEffect(() => {
    const timer = setTimeout(() => {
      if (step === 0) setStep(1)
      else if (step === 1) setReady(true)
    }, step === 0 ? 2200 : 1400)
    return () => clearTimeout(timer)
  }, [step])

  const scrollTo = (ratio: number) => {
    onComplete()
    setTimeout(() => {
      const total = document.documentElement.scrollHeight - window.innerHeight
      window.scrollTo({ top: ratio * total, behavior: 'smooth' })
    }, 600)
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 100,
      background: 'linear-gradient(160deg, #040404 0%, #0e0c18 60%, #04080a 100%)',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      overflow: 'hidden',
    }}>
      {/* Grid */}
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.04,
        backgroundImage: 'linear-gradient(#c8a84b 1px, transparent 1px), linear-gradient(90deg, #c8a84b 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }} />

      {/* Name + title */}
      <div style={{ textAlign: 'center', animation: 'fadeUp 1.2s ease both' }}>
        <p style={{ color: '#c8a84b', fontSize: 11, letterSpacing: 6, textTransform: 'uppercase', marginBottom: 28, fontFamily: 'system-ui' }}>
          CV
        </p>
        <h1 style={{ color: '#fff', fontSize: 'clamp(52px, 8vw, 96px)', fontWeight: 300, letterSpacing: 4, marginBottom: 12 }}>
          Sarah Zahaf
        </h1>
        <p style={{ color: '#c8a84b', fontSize: 18, fontWeight: 300, letterSpacing: 2, marginBottom: 6 }}>
          Data Analyst · MSc Data for Finance
        </p>
        <p style={{ color: '#555', fontSize: 13, fontFamily: 'system-ui', letterSpacing: 1, marginBottom: 40 }}>
          Albert School × Mines Paris · PSL
        </p>

        {/* Intro sentence */}
        {step >= 1 && (
          <p style={{
            color: '#888', fontSize: 14, fontFamily: 'system-ui', letterSpacing: 0.5,
            maxWidth: 480, margin: '0 auto 44px', lineHeight: 1.7,
            animation: 'fadeUp 0.9s ease both',
          }}>
            {lang === 'en'
              ? <>I sit at the crossroads of <span style={{ color: '#c8a84b' }}>data</span>, <span style={{ color: '#c8a84b' }}>finance</span> and <span style={{ color: '#c8a84b' }}>AI</span> — looking for an environment where innovation isn't a buzzword, it's the way of working.</>
              : <>Je suis à la croisée de la <span style={{ color: '#c8a84b' }}>data</span>, de la <span style={{ color: '#c8a84b' }}>finance</span> et de l'<span style={{ color: '#c8a84b' }}>IA</span> et je cherche un environnement où l'innovation n'est pas un mot, c'est la manière de travailler.</>
            }
          </p>
        )}

        {/* Buttons */}
        {ready && (
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', animation: 'fadeUp 0.7s ease both' }}>
            <button
              onClick={onComplete}
              style={{
                padding: '13px 32px',
                background: '#c8a84b',
                border: 'none', borderRadius: 2,
                color: '#000', fontSize: 11,
                fontFamily: 'system-ui', letterSpacing: 3,
                textTransform: 'uppercase', cursor: 'pointer',
                fontWeight: 700,
                transition: 'opacity 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
              onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
            >
              {t('Entrer dans le musée')}
            </button>

            <button
              onClick={() => scrollTo(0.32)}
              style={{
                padding: '13px 32px',
                background: 'transparent',
                border: '1px solid #333', borderRadius: 2,
                color: '#777', fontSize: 11,
                fontFamily: 'system-ui', letterSpacing: 3,
                textTransform: 'uppercase', cursor: 'pointer',
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#c8a84b'; e.currentTarget.style.color = '#c8a84b' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = '#333'; e.currentTarget.style.color = '#777' }}
            >
              {t('Expériences')}
            </button>

            <button
              onClick={() => scrollTo(0.65)}
              style={{
                padding: '13px 32px',
                background: 'transparent',
                border: '1px solid #333', borderRadius: 2,
                color: '#777', fontSize: 11,
                fontFamily: 'system-ui', letterSpacing: 3,
                textTransform: 'uppercase', cursor: 'pointer',
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#c8a84b'; e.currentTarget.style.color = '#c8a84b' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = '#333'; e.currentTarget.style.color = '#777' }}
            >
              {t('Formation')}
            </button>
          </div>
        )}
      </div>

      {/* Bottom pulse line */}
      {!ready && (
        <div style={{
          position: 'absolute', bottom: 48,
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10,
        }}>
          <div style={{ width: 1, height: 50, background: 'linear-gradient(to bottom, transparent, #c8a84b55)' }} />
        </div>
      )}
    </div>
  )
}
