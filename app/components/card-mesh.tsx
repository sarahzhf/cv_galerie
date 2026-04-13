'use client'

import { useRef, useState, useMemo, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export interface CardData {
  id: string
  company?: string
  school?: string
  title?: string
  sub?: string
  role?: string
  degree?: string
  description?: string
  period: string
  color: string
  accent: string
  tags: string[]
  bullets: string[]
  logo?: string
  logoSecondary?: string
  screenshots?: string[]
}

interface Props {
  data: CardData
  position: [number, number, number]
  rotation?: [number, number, number]
  onClick: () => void
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.lineTo(x + w - r, y)
  ctx.arcTo(x + w, y, x + w, y + r, r)
  ctx.lineTo(x + w, y + h - r)
  ctx.arcTo(x + w, y + h, x + w - r, y + h, r)
  ctx.lineTo(x + r, y + h)
  ctx.arcTo(x, y + h, x, y + h - r, r)
  ctx.lineTo(x, y + r)
  ctx.arcTo(x, y, x + r, y, r)
  ctx.closePath()
}

function drawLogo(ctx: CanvasRenderingContext2D, img: HTMLImageElement, x: number, y: number, maxW: number, maxH: number) {
  const aspect = img.naturalWidth / img.naturalHeight
  let iw = maxW, ih = maxW / aspect
  if (ih > maxH) { ih = maxH; iw = maxH * aspect }
  ctx.drawImage(img, x + (maxW - iw) / 2, y + (maxH - ih) / 2, iw, ih)
}

function buildTexture(
  d: CardData,
  logoEl: HTMLImageElement | null,
  logoSecEl: HTMLImageElement | null
): THREE.CanvasTexture {
  const W = 900, H = 620
  const canvas = document.createElement('canvas')
  canvas.width = W; canvas.height = H
  const ctx = canvas.getContext('2d')!

  // Background
  const bg = ctx.createLinearGradient(0, 0, 0, H)
  bg.addColorStop(0, '#0a0a12')
  bg.addColorStop(0.5, d.color + '44')
  bg.addColorStop(1, '#060608')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, W, H)

  // Gold border
  ctx.strokeStyle = '#c8a84b'
  ctx.lineWidth = 3
  ctx.strokeRect(6, 6, W - 12, H - 12)

  // Inner accent line
  ctx.strokeStyle = d.accent
  ctx.lineWidth = 1
  ctx.globalAlpha = 0.5
  ctx.strokeRect(16, 16, W - 32, H - 32)
  ctx.globalAlpha = 1

  // Top accent bar
  const bar = ctx.createLinearGradient(24, 0, W - 24, 0)
  bar.addColorStop(0, d.accent + '00')
  bar.addColorStop(0.5, d.accent)
  bar.addColorStop(1, d.accent + '00')
  ctx.fillStyle = bar
  ctx.fillRect(24, 24, W - 48, 3)

  // ── Logo badge(s) — top right ──
  const bw = 210
  const bx = W - bw - 24

  if (logoEl && logoSecEl) {
    // Two logos stacked vertically
    const bh1 = 78, bh2 = 72, gap = 8
    const by1 = 20, by2 = by1 + bh1 + gap

    ctx.fillStyle = 'rgba(255,255,255,0.97)'
    roundRect(ctx, bx, by1, bw, bh1, 8); ctx.fill()
    roundRect(ctx, bx, by2, bw, bh2, 8); ctx.fill()

    drawLogo(ctx, logoEl,    bx + 12, by1 + 8,  bw - 24, bh1 - 16)
    drawLogo(ctx, logoSecEl, bx + 12, by2 + 8,  bw - 24, bh2 - 16)
  } else if (logoEl) {
    const bh = 84
    const by = 20

    ctx.fillStyle = 'rgba(255,255,255,0.97)'
    roundRect(ctx, bx, by, bw, bh, 8); ctx.fill()

    drawLogo(ctx, logoEl, bx + 12, by + 8, bw - 24, bh - 16)
  }

  // Company / School name — stays in left zone, clear of logo column
  const hasLogo = logoEl != null
  const titleMaxW = hasLogo ? bx - 60 : W - 80
  const title = d.company || d.school || d.title || ''
  ctx.font = 'bold 42px sans-serif'
  ctx.fillStyle = '#ffffff'
  ctx.textAlign = 'left'
  // Truncate if too long
  let displayTitle = title
  while (ctx.measureText(displayTitle).width > titleMaxW && displayTitle.length > 4) {
    displayTitle = displayTitle.slice(0, -1)
  }
  if (displayTitle !== title) displayTitle += '…'
  ctx.fillText(displayTitle, 40, 76)

  if (d.sub) {
    ctx.font = '17px sans-serif'
    ctx.fillStyle = '#c8a84b'
    ctx.fillText(d.sub, 40, 100)
  }

  // Role / Degree
  const subtitle = d.role || d.degree || ''
  ctx.font = 'italic 21px Georgia, serif'
  ctx.fillStyle = d.accent
  ctx.fillText(subtitle, 40, d.sub ? 130 : 112)

  // Period
  ctx.font = '15px system-ui, sans-serif'
  ctx.fillStyle = '#777'
  ctx.fillText(d.period, 40, d.sub ? 156 : 138)

  // Divider
  const div = ctx.createLinearGradient(40, 0, W - 40, 0)
  div.addColorStop(0, '#c8a84b')
  div.addColorStop(1, d.accent + '44')
  ctx.strokeStyle = div
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.moveTo(40, 178)
  ctx.lineTo(W - 40, 178)
  ctx.stroke()

  // Tags
  let tx = 40
  ctx.font = 'bold 13px system-ui'
  d.tags.forEach(tag => {
    const tw = ctx.measureText(tag).width + 20
    if (tx + tw > W - 40) return
    ctx.fillStyle = d.accent + '22'
    roundRect(ctx, tx, 194, tw, 26, 4)
    ctx.fill()
    ctx.strokeStyle = d.accent + '66'
    ctx.lineWidth = 1
    ctx.stroke()
    ctx.fillStyle = '#ddd'
    ctx.fillText(tag, tx + 10, 211)
    tx += tw + 10
  })

  // Bullets
  ctx.font = '18px Georgia, serif'
  ctx.fillStyle = '#ccc'
  ctx.textAlign = 'left'
  d.bullets.forEach((b, i) => {
    const y = 252 + i * 68
    if (y > H - 50) return
    ctx.fillStyle = d.accent
    ctx.beginPath()
    ctx.arc(46, y - 5, 5, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#ccc'
    const words = b.split(' ')
    let line = '', lineY = y
    for (const w of words) {
      const test = line + w + ' '
      if (ctx.measureText(test).width > 760 && line) {
        ctx.fillText(line.trim(), 62, lineY)
        line = w + ' '; lineY += 26
      } else line = test
    }
    ctx.fillText(line.trim(), 62, lineY)
  })

  // Bottom hint
  ctx.font = 'italic 14px system-ui'
  ctx.fillStyle = '#b89030'
  ctx.globalAlpha = 0.6
  ctx.textAlign = 'center'
  ctx.fillText('Cliquez pour les détails →', W / 2, H - 22)
  ctx.globalAlpha = 1

  return new THREE.CanvasTexture(canvas)
}

export default function CardMesh({ data, position, rotation = [0, 0, 0], onClick }: Props) {
  const groupRef = useRef<THREE.Group>(null)
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)
  const [logoEl, setLogoEl] = useState<HTMLImageElement | null>(null)
  const [logoSecEl, setLogoSecEl] = useState<HTMLImageElement | null>(null)

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'default'
  }, [hovered])

  useEffect(() => {
    if (!data.logo) return
    const img = new Image()
    img.onload = () => setLogoEl(img)
    img.src = data.logo
  }, [data.logo])

  useEffect(() => {
    if (!data.logoSecondary) return
    const img = new Image()
    img.onload = () => setLogoSecEl(img)
    img.src = data.logoSecondary
  }, [data.logoSecondary])

  const texture = useMemo(
    () => buildTexture(data, logoEl, logoSecEl),
    [data, logoEl, logoSecEl]
  )

  useFrame((state) => {
    if (!groupRef.current) return
    const float = Math.sin(state.clock.elapsedTime * 0.6 + position[0]) * 0.04
    groupRef.current.position.y = position[1] + float
    if (meshRef.current) {
      const target = hovered ? 1.06 : 1
      const s = meshRef.current.scale.x
      meshRef.current.scale.setScalar(s + (target - s) * 0.08)
    }
  })

  const frameMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#c8a84b', metalness: 0.9, roughness: 0.1,
    emissive: '#332200', emissiveIntensity: hovered ? 0.5 : 0.2,
  }), [hovered])

  return (
    <group ref={groupRef} position={position} rotation={rotation}>
      <mesh castShadow>
        <boxGeometry args={[5.2, 3.8, 0.12]} />
        <primitive object={frameMat} attach="material" />
      </mesh>

      <mesh
        ref={meshRef}
        position={[0, 0, 0.07]}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={onClick}
      >
        <planeGeometry args={[4.9, 3.5]} />
        <meshStandardMaterial
          map={texture}
          emissive={data.accent}
          emissiveIntensity={hovered ? 0.06 : 0.01}
        />
      </mesh>

      {hovered && (
        <pointLight position={[0, 0, 0.8]} color={data.accent} intensity={1.2} distance={4} />
      )}
    </group>
  )
}
