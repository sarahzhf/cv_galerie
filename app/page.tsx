'use client'

import { useState, useEffect, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment } from '@react-three/drei'
import dynamic from 'next/dynamic'
import Entrance from './components/entrance'
import Navbar from './components/navbar'
import ProfileButton from './components/profile'
import CardModal from './components/card-modal'
import type { CardData } from './components/card-mesh'
import { LanguageProvider, useLanguage } from './context/language'

const Gallery = dynamic(() => import('./components/gallery'), { ssr: false })

function CVPageInner() {
  const [entered, setEntered] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [selectedCard, setSelectedCard] = useState<CardData | null>(null)
  const { t } = useLanguage()

  useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY
      const total = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(total > 0 ? Math.min(1, Math.max(0, top / total)) : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!entered) return <Entrance onComplete={() => setEntered(true)} />

  return (
    <>
      {/* Scroll spacer — drives the document scroll height */}
      <div style={{ height: '700vh', pointerEvents: 'none' }} />

      {/* 3D Scene — fixed fullscreen */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 1 }}>
        <Canvas
          camera={{ position: [0, 1.6, 9], fov: 62, near: 0.1, far: 300 }}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
          dpr={[1, 1.5]}
        >
          <Suspense fallback={null}>
            <Environment preset="warehouse" />
            <Gallery scrollProgress={scrollProgress} onCardClick={setSelectedCard} />
          </Suspense>
        </Canvas>
      </div>

      {/* UI overlay */}
      <Navbar scrollProgress={scrollProgress} />
      <ProfileButton />
      {selectedCard && <CardModal card={selectedCard} onClose={() => setSelectedCard(null)} />}

      {/* Scroll hint */}
      {scrollProgress < 0.03 && (
        <div style={{
          position: 'fixed', bottom: 36, left: '50%', transform: 'translateX(-50%)',
          zIndex: 50, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
          animation: 'fadeUp 1s ease 1s both',
        }}>
          <p style={{ color: '#c8a84b99', fontSize: 11, fontFamily: 'system-ui', letterSpacing: 4, textTransform: 'uppercase' }}>
            {t('Défilez pour explorer')}
          </p>
          <div style={{
            width: 1, height: 40,
            background: 'linear-gradient(to bottom, #c8a84b, transparent)',
            animation: 'scrollPulse 1.5s ease infinite',
          }} />
        </div>
      )}

      {/* Section indicator — right side */}
      <div style={{
        position: 'fixed', right: 28, top: '50%', transform: 'translateY(-50%)',
        zIndex: 50, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
      }}>
        <div style={{ width: 2, height: 120, background: '#1a1a1a', borderRadius: 1, overflow: 'hidden' }}>
          <div style={{
            width: '100%',
            height: `${scrollProgress * 100}%`,
            background: 'linear-gradient(to bottom, #c8a84b88, #c8a84b)',
            transition: 'height 0.2s',
          }} />
        </div>
        <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#c8a84b', animation: 'pulse-gold 2s infinite' }} />
      </div>

      <style>{`
        @keyframes scrollPulse {
          0%, 100% { opacity: 1; transform: scaleY(1); }
          50% { opacity: 0.4; transform: scaleY(0.7); }
        }
      `}</style>
    </>
  )
}

export default function CVPage() {
  return (
    <LanguageProvider>
      <CVPageInner />
    </LanguageProvider>
  )
}
