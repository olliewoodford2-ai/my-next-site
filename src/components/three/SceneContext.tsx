'use client'

import React, { useMemo } from 'react'
import { useScrollStore } from '@/store'

interface SceneContextValue {
  isActive: boolean
  sceneId: string
}

const SceneContext = React.createContext<SceneContextValue | null>(null)

export function useSceneContext() {
  const context = React.useContext(SceneContext)
  if (!context) {
    throw new Error('useSceneContext must be used within a SceneProvider')
  }
  return context
}

export function SceneProvider({ children, sceneId }: { children: React.ReactNode; sceneId: string }) {
  const currentScene = useScrollStore((state) => state.currentScene)
  const isActive = currentScene === sceneId
  const sceneContext = useMemo(() => ({ isActive, sceneId }), [isActive, sceneId])

  return (
    <SceneContext.Provider value={sceneContext}>
      <group visible={isActive}>{children}</group>
    </SceneContext.Provider>
  )
}
