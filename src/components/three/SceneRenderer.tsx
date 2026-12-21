'use client'

import { AfterimageScene } from '@/components/scenes/AfterimageScene'
import { FinaleScene } from '@/components/scenes/FinaleScene'
import { GenesisScene } from '@/components/scenes/GenesisScene'
import { HeroScene } from '@/components/scenes/HeroScene'
import { OpeningScene } from '@/components/scenes/OpeningScene'
import { OracleScene } from '@/components/scenes/OracleScene'
import { SceneProvider } from '@/components/three/SceneContext'
import { useSceneSound } from '@/hooks/useSoundManager'
import { useScrollStore } from '@/store'

export function SceneRenderer() {
  const currentScene = useScrollStore((state) => state.currentScene)
  useSceneSound(currentScene)

  return (
    <SceneProvider sceneId={currentScene}>
      {currentScene === 'opening' && <OpeningScene />}
      {currentScene === 'hero' && <HeroScene />}
      {currentScene === 'genesis' && <GenesisScene />}
      {currentScene === 'oracle' && <OracleScene />}
      {currentScene === 'afterimage' && <AfterimageScene />}
      {currentScene === 'finale' && <FinaleScene />}
    </SceneProvider>
  )
}
