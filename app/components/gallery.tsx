'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, Float, useTexture, useGLTF, Center } from '@react-three/drei'
import * as THREE from 'three'

function Aphrodite() {
  const { scene } = useGLTF('/glb/aphrodite_of_milos_a_plaster_cast.glb')
  scene.traverse((child: any) => {
    if (child.isMesh && child.material) {
      child.material.color = new THREE.Color('#aaaaaa')
    }
  })
  return (
    <primitive
      object={scene}
      position={[-8.2, -0.3, -2.5]}
      scale={0.004}
      rotation={[0, 0.2, 0]}
    />
  )
}

function OrnateMirror({ position }: { position: [number, number, number] }) {
  const { scene: s } = useGLTF('/glb/ornate_mirror.glb')
  const scene = s.clone()
  return (
    <primitive
      object={scene}
      position={position}
      scale={8}
      rotation={[0, 0, 0]}
    />
  )
}

function GoldDeco({ position }: { position: [number, number, number] }) {
  const { scene: s } = useGLTF('/glb/night_and_day.glb')
  const scene = s.clone()
  scene.traverse((child: any) => {
    if (child.isMesh && child.material) {
      child.material = child.material.clone()
      child.material.color = new THREE.Color('#c8a84b')
      child.material.metalness = 0.8
      child.material.roughness = 0.2
      child.material.emissive = new THREE.Color('#332200')
      child.material.emissiveIntensity = 0.3
    }
  })
  return (
    <primitive
      object={scene}
      position={position}
      scale={0.06}
      rotation={[0, 0, 0]}
    />
  )
}

function WoodCarving({ position }: { position: [number, number, number] }) {
  const { scene: s } = useGLTF('/glb/wood_carving_405x280x56mm.glb')
  const scene = s.clone()
  scene.traverse((child: any) => {
    if (child.isMesh && child.material) {
      child.material = child.material.clone()
      child.material.color = new THREE.Color('#c8a84b')
      child.material.metalness = 0.8
      child.material.roughness = 0.2
      child.material.emissive = new THREE.Color('#332200')
      child.material.emissiveIntensity = 0.3
    }
  })
  return (
    <primitive
      object={scene}
      position={position}
      scale={0.005}
      rotation={[0, 0, 0]}
    />
  )
}

function ElisaPainting() {
  const { scene } = useGLTF('/glb/elisa_masriera_-_francesc_masriera_manovens.glb')
  return (
    <primitive
      object={scene}
      position={[94, 1.6, -6.5]}
      scale={0.12}
      rotation={[0.02, 0.08, 0]}
    />
  )
}

function HagarPainting() {
  const { scene } = useGLTF('/glb/hagar_und_ismael.glb')
  return (
    <primitive
      object={scene}
      position={[50, 1.6, -6]}
      scale={0.12}
      rotation={[0.28, 0.08, 0]}
    />
  )
}

function PiazzaPainting() {
  const { scene } = useGLTF('/glb/piazza.glb')
  return (
    <primitive
      object={scene}
      position={[6, 1.6, -6.5]}
      scale={0.12}
      rotation={[0, 0, 0]}
    />
  )
}

function PhotoCircle() {
  const texture = useTexture('/sarah.jpg')
  // Crop exactement sur le cercle blanc tracé : centre ~50% horizontal, ~36% vertical depuis le haut
  // Image portrait 1206×2622, ratio = 0.46 → repeat.y = repeat.x * 0.46 pour carré réel
  texture.repeat.set(0.30, 0.138)
  texture.offset.set(0.347, 0.375)
  texture.wrapS = THREE.ClampToEdgeWrapping
  texture.wrapT = THREE.ClampToEdgeWrapping
  return (
    <mesh position={[0, 0.1, -4.9]}>
      <circleGeometry args={[1.1, 64]} />
      <meshStandardMaterial map={texture} />
    </mesh>
  )
}
import CardMesh, { type CardData } from './card-mesh'
import { EXPERIENCES, FORMATIONS, PROJETS } from '../data/cv'
import { EXPERIENCES_EN, FORMATIONS_EN, PROJETS_EN } from '../data/cv.en'
import { useLanguage } from '../context/language'

const TOTAL = 118 // corridor length

export default function Gallery({ scrollProgress, onCardClick }: { scrollProgress: number; onCardClick: (card: CardData) => void }) {
  const groupRef = useRef<THREE.Group>(null)
  const camRef = useRef({ x: 0 })
  const { lang, t } = useLanguage()

  const experiences = lang === 'en' ? EXPERIENCES_EN : EXPERIENCES
  const formations  = lang === 'en' ? FORMATIONS_EN  : FORMATIONS
  const projets     = lang === 'en' ? PROJETS_EN     : PROJETS

  useFrame(({ camera }) => {
    if (camera.position.x === 0 && camera.position.z === 0) {
      camera.position.set(0, 1.6, 9)
    }

    const targetX = -scrollProgress * TOTAL

    if (groupRef.current) {
      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x, targetX, 0.07
      )
    }

    // Camera subtle sway
    const camX = scrollProgress * TOTAL * 0.08
    camRef.current.x = THREE.MathUtils.lerp(camRef.current.x, camX, 0.05)
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, camRef.current.x * 0.1, 0.1)

    const lookX = -scrollProgress * TOTAL * 0.05
    camera.lookAt(new THREE.Vector3(lookX, 1.2, 0))
  })

  return (
    <>
      {/* Global lights */}
      <ambientLight intensity={0.3} color="#fff5e8" />
      <directionalLight position={[10, 12, 8]} intensity={0.8} color="#fff8f0" />

      {/* Warm ceiling lights along corridor */}
      {Array.from({ length: 14 }, (_, i) => (
        <group key={i} position={[i * 9 - 5, 5.5, 0]}>
          <pointLight intensity={1.8} distance={14} color="#ffcc88" decay={2} />
          <mesh>
            <sphereGeometry args={[0.25, 12, 12]} />
            <meshStandardMaterial emissive="#ff9933" emissiveIntensity={1.2} color="#000" />
          </mesh>
        </group>
      ))}

      <group ref={groupRef}>
        {/* ── Floor ── */}
        <mesh position={[TOTAL / 2 - 5, -3.2, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[TOTAL + 20, 18]} />
          <meshStandardMaterial color="#1a1510" metalness={0.2} roughness={0.85} />
        </mesh>

        {/* ── Ceiling ── */}
        <mesh position={[TOTAL / 2 - 5, 7, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[TOTAL + 20, 18]} />
          <meshStandardMaterial color="#0d0d0d" />
        </mesh>

        {/* ── Back wall (north) ── */}
        <mesh position={[TOTAL / 2 - 5, 2, -7]}>
          <planeGeometry args={[TOTAL + 20, 20]} />
          <meshStandardMaterial color="#111118" metalness={0.05} roughness={0.9} />
        </mesh>

        {/* ── Left wall (entrance) ── */}
        <mesh position={[-15, 2, 0]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[18, 20]} />
          <meshStandardMaterial color="#0e0e18" />
        </mesh>

        {/* ── Right wall (end) ── */}
        <mesh position={[TOTAL + 5, 2, 0]} rotation={[0, -Math.PI / 2, 0]}>
          <planeGeometry args={[18, 20]} />
          <meshStandardMaterial color="#0e0e18" />
        </mesh>

        {/* ── Gold floor strip ── */}
        <mesh position={[TOTAL / 2 - 5, -3.19, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[TOTAL + 20, 0.08]} />
          <meshStandardMaterial color="#c8a84b" metalness={0.9} roughness={0.1} emissive="#c8a84b" emissiveIntensity={0.15} />
        </mesh>

        {/* ════════ Aphrodite statue — gauche du hall ════════ */}
        <Aphrodite />

        {/* ════════ HALL — floating intro ════════ */}
        <Float speed={1.2} floatIntensity={0.3}>
          <Text position={[0, 3.8, -5]} fontSize={0.9} color="#c8a84b" anchorX="center" anchorY="middle" letterSpacing={0.1}>
            SARAH ZAHAF
          </Text>
          <Text position={[0, 2.8, -5]} fontSize={0.38} color="#aaaaaa" anchorX="center" anchorY="middle" letterSpacing={0.05}>
            {t('Data & IA · Disponible sept. 2026')}
          </Text>
          <Text position={[0, 2.15, -5]} fontSize={0.26} color="#b89030" anchorX="center" anchorY="middle" letterSpacing={0.04}>
            Albert School × Mines Paris · PSL
          </Text>
        </Float>

        {/* ── Piazza painting sur le mur ── */}
        <PiazzaPainting />

        {/* ── Hagar painting gauche Albert School ── */}
        <HagarPainting />

        {/* ── Elisa painting gauche Atelier Lumière ── */}
        <ElisaPainting />

        {/* ── Miroir droite AYN Agency ── */}
        <OrnateMirror position={[38, -2.5, -6.8]} />

        {/* ── Miroir droite URJC ── */}
        <OrnateMirror position={[84, -2.5, -6.8]} />

        {/* ── Gold deco entre Setec et Actheos ── */}
        <GoldDeco position={[17, 1.6, -6.8]} />

        {/* ── Gold deco entre IAE et URJC ── */}
        <GoldDeco position={[73, 1.6, -6.8]} />

        {/* ── Wood carving entre Actheos et AYN ── */}
        <WoodCarving position={[27, 1.6, -6.8]} />

        {/* ── Wood carving entre Albert School et IAE ── */}
        <WoodCarving position={[63, 1.6, -6.8]} />

        {/* ── Wood carving entre Atelier Lumière et Whispho ── */}
        <WoodCarving position={[105, 1.6, -6.8]} />

        {/* Photo circulaire */}
        <PhotoCircle />
        {/* Anneau doré autour de la photo */}
        <mesh position={[0, 0.1, -4.88]}>
          <ringGeometry args={[1.1, 1.18, 64]} />
          <meshStandardMaterial color="#c8a84b" metalness={0.9} roughness={0.1} emissive="#c8a84b" emissiveIntensity={0.3} />
        </mesh>

        {/* Pedestal */}
        <mesh position={[0, -1.5, -4]}>
          <boxGeometry args={[4, 0.15, 0.4]} />
          <meshStandardMaterial color="#c8a84b" metalness={0.8} roughness={0.2} />
        </mesh>

        {/* ════════ SECTION LABEL — Expérience Pro ════════ */}
        <Text position={[22, 5.6, -5.5]} fontSize={0.55} color="#c8a84b" anchorX="center" letterSpacing={0.12}>
          {t('EXPÉRIENCE PROFESSIONNELLE')}
        </Text>
        {/* Decorative line under section label */}
        <mesh position={[22, 5.1, -6.5]}>
          <planeGeometry args={[14, 0.04]} />
          <meshStandardMaterial color="#c8a84b" emissive="#c8a84b" emissiveIntensity={0.8} />
        </mesh>

        {/* ── Experience cards on north wall ── */}
        {experiences.map((exp, i) => (
          <CardMesh
            key={exp.id}
            data={exp}
            position={[12 + i * 10, 1.6, -6.5]}
            onClick={() => setTimeout(() => onCardClick(exp), 0)}
          />
        ))}

        {/* Spotlight rigs for exp cards */}
        {experiences.map((exp, i) => (
          <spotLight
            key={exp.id}
            position={[12 + i * 10, 5.5, -3]}
            target-position={[12 + i * 10, 1.6, -6.5]}
            angle={0.35}
            penumbra={0.5}
            intensity={2}
            color={exp.accent}
            distance={10}
          />
        ))}

        {/* ════════ TRANSITION ARCH ════════ */}
        <Text position={[42, 4.5, -3]} fontSize={0.38} color="#555544" anchorX="center" letterSpacing={0.08}>
          · · ·
        </Text>
        {/* Vertical gold pillars */}
        {[-1, 1].map(side => (
          <mesh key={side} position={[42, 2, side * 4]}>
            <boxGeometry args={[0.15, 10, 0.15]} />
            <meshStandardMaterial color="#c8a84b" metalness={0.9} roughness={0.1} />
          </mesh>
        ))}

        {/* ════════ SECTION LABEL — Académique ════════ */}
        <Text position={[68, 5.6, -5.5]} fontSize={0.55} color="#c8a84b" anchorX="center" letterSpacing={0.12}>
          {t('PARCOURS ACADÉMIQUE')}
        </Text>
        <mesh position={[68, 5.1, -6.5]}>
          <planeGeometry args={[11, 0.04]} />
          <meshStandardMaterial color="#c8a84b" emissive="#c8a84b" emissiveIntensity={0.8} />
        </mesh>

        {/* ── Formation cards on north wall ── */}
        {formations.map((f, i) => (
          <CardMesh
            key={f.id}
            data={f}
            position={[58 + i * 10, 1.6, -6.5]}
            onClick={() => setTimeout(() => onCardClick(f), 0)}
          />
        ))}

        {/* Spotlights for formation cards */}
        {formations.map((f, i) => (
          <spotLight
            key={f.id}
            position={[58 + i * 10, 5.5, -3]}
            target-position={[58 + i * 10, 1.6, -6.5]}
            angle={0.35}
            penumbra={0.5}
            intensity={2}
            color={f.accent}
            distance={10}
          />
        ))}

        {/* ════════ TRANSITION ARCH 2 ════════ */}
        {[-1, 1].map(side => (
          <mesh key={side} position={[90, 2, side * 4]}>
            <boxGeometry args={[0.15, 10, 0.15]} />
            <meshStandardMaterial color="#c8a84b" metalness={0.9} roughness={0.1} />
          </mesh>
        ))}

        {/* ════════ SECTION LABEL — Projets ════════ */}
        <Text position={[108, 5.6, -5.5]} fontSize={0.55} color="#c8a84b" anchorX="center" letterSpacing={0.12}>
          {t('PROJETS PERSONNELS')}
        </Text>
        <mesh position={[108, 5.1, -6.5]}>
          <planeGeometry args={[10, 0.04]} />
          <meshStandardMaterial color="#c8a84b" emissive="#c8a84b" emissiveIntensity={0.8} />
        </mesh>

        {/* ── Projet cards ── */}
        {projets.map((p, i) => (
          <CardMesh
            key={p.id}
            data={p}
            position={[100 + i * 10, 1.6, -6.5]}
            onClick={() => setTimeout(() => onCardClick(p), 0)}
          />
        ))}

        {/* Spotlights for projet cards */}
        {projets.map((p, i) => (
          <spotLight
            key={p.id}
            position={[100 + i * 10, 5.5, -3]}
            target-position={[100 + i * 10, 1.6, -6.5]}
            angle={0.35}
            penumbra={0.5}
            intensity={2}
            color={p.accent}
            distance={10}
          />
        ))}

        {/* ════════ END WALL — finale ════════ */}
        <Float speed={0.8}>
          <Text position={[115, 3, -5.5]} fontSize={0.5} color="#c8a84b" anchorX="center" letterSpacing={0.1}>
            {t('Disponible · Sept. 2026')}
          </Text>
          <Text position={[115, 2.2, -5.5]} fontSize={0.3} color="#888888" anchorX="center" letterSpacing={0.06}>
            {t('CDI Data · IA · IT')}
          </Text>
        </Float>
      </group>
    </>
  )
}
