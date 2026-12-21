'use client'

import { useCallback, useEffect, useMemo } from 'react'
import { useSoundStore } from '@/store'

interface AudioEngine {
  context: AudioContext
  master: GainNode
  ambient: GainNode
  effects: GainNode
  music: GainNode
  oscillators: Set<OscillatorNode>
}

let engine: AudioEngine | null = null

function closeAudioEngine() {
  const activeEngine = engine
  if (!activeEngine) return

  activeEngine.oscillators.forEach((oscillator) => {
    try {
      oscillator.stop()
    } catch {
      // Oscillators that have already stopped need no further cleanup.
    }
  })
  activeEngine.oscillators.clear()
  void activeEngine.context.close()
  engine = null
}

async function initializeAudioEngine() {
  if (!engine) {
    const AudioContextConstructor = window.AudioContext ??
      (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AudioContextConstructor) throw new Error('Web Audio is not supported in this browser.')

    const context = new AudioContextConstructor()
    const master = context.createGain()
    const ambient = context.createGain()
    const effects = context.createGain()
    const music = context.createGain()
    const { isMuted, masterVolume, ambientVolume, effectsVolume, musicVolume } = useSoundStore.getState()

    master.gain.value = isMuted ? 0 : masterVolume
    ambient.gain.value = ambientVolume
    effects.gain.value = effectsVolume
    music.gain.value = musicVolume
    ambient.connect(master)
    effects.connect(master)
    music.connect(master)
    master.connect(context.destination)

    engine = { context, master, ambient, effects, music, oscillators: new Set() }
    window.addEventListener('pagehide', closeAudioEngine, { once: true })
  }

  if (engine.context.state === 'suspended') await engine.context.resume()
}

function rampGain(node: GainNode | undefined, value: number) {
  if (!node || !engine) return
  const now = engine.context.currentTime
  node.gain.cancelScheduledValues(now)
  node.gain.setTargetAtTime(value, now, 0.04)
}

export function useSoundManager() {
  const isMuted = useSoundStore((state) => state.isMuted)
  const masterVolume = useSoundStore((state) => state.masterVolume)
  const ambientVolume = useSoundStore((state) => state.ambientVolume)
  const effectsVolume = useSoundStore((state) => state.effectsVolume)
  const musicVolume = useSoundStore((state) => state.musicVolume)
  const setMute = useSoundStore((state) => state.setMute)
  const setMasterVolume = useSoundStore((state) => state.setMasterVolume)
  const setAmbientVolume = useSoundStore((state) => state.setAmbientVolume)
  const setEffectsVolume = useSoundStore((state) => state.setEffectsVolume)
  const setMusicVolume = useSoundStore((state) => state.setMusicVolume)

  const initializeAudio = useCallback(() => initializeAudioEngine(), [])

  const playTone = useCallback((
    bus: 'ambient' | 'effects' | 'music',
    frequency: number,
    duration: number,
    type: OscillatorType,
    gain: number,
    signal?: AbortSignal,
  ) => {
    if (!engine || useSoundStore.getState().isMuted || signal?.aborted) return

    const activeEngine = engine
    const oscillator = activeEngine.context.createOscillator()
    const envelope = activeEngine.context.createGain()
    const now = activeEngine.context.currentTime
    const end = now + Math.max(0.06, duration)

    oscillator.type = type
    oscillator.frequency.value = frequency
    envelope.gain.setValueAtTime(0.0001, now)
    envelope.gain.exponentialRampToValueAtTime(Math.max(0.0001, gain), now + 0.035)
    envelope.gain.exponentialRampToValueAtTime(0.0001, end)
    oscillator.connect(envelope)
    envelope.connect(activeEngine[bus])
    activeEngine.oscillators.add(oscillator)

    const stopOscillator = () => {
      try {
        oscillator.stop()
      } catch {
        // The scheduled end may already have stopped this oscillator.
      }
    }
    signal?.addEventListener('abort', stopOscillator, { once: true })
    oscillator.onended = () => {
      signal?.removeEventListener('abort', stopOscillator)
      activeEngine.oscillators.delete(oscillator)
      oscillator.disconnect()
      envelope.disconnect()
    }
    oscillator.start(now)
    oscillator.stop(end)
    return oscillator
  }, [])

  const playAmbientTone = useCallback((frequency: number, duration: number, type: OscillatorType = 'sine', gain = 0.1, signal?: AbortSignal) => (
    playTone('ambient', frequency, duration, type, gain, signal)
  ), [playTone])

  const playEffectTone = useCallback((frequency: number, duration: number, type: OscillatorType = 'sine', gain = 0.2, signal?: AbortSignal) => (
    playTone('effects', frequency, duration, type, gain, signal)
  ), [playTone])

  const playMusicTone = useCallback((frequency: number, duration: number, type: OscillatorType = 'sine', gain = 0.15, signal?: AbortSignal) => (
    playTone('music', frequency, duration, type, gain, signal)
  ), [playTone])

  const playSequence = useCallback((
    frequencies: number[],
    interval: number,
    type: OscillatorType = 'sine',
    gain = 0.15,
    signal?: AbortSignal,
  ) => {
    const timeouts = frequencies.map((frequency, index) => {
      let timeout: NodeJS.Timeout
      const onAbort = () => clearTimeout(timeout)
      timeout = setTimeout(() => {
        signal?.removeEventListener('abort', onAbort)
        if (!signal?.aborted && !useSoundStore.getState().isMuted) {
          playAmbientTone(frequency, interval * 1.5, type, gain, signal)
        }
      }, index * interval)
      signal?.addEventListener('abort', onAbort, { once: true })
      return timeout
    })
    return timeouts
  }, [playAmbientTone])

  const updateVolume = useCallback((
    setter: (value: number) => void,
    node: 'master' | 'ambient' | 'effects' | 'music',
    volume: number,
  ) => {
    setter(volume)
    rampGain(engine?.[node], volume)
  }, [])

  const toggleMute = useCallback(() => {
    const nextMuted = !useSoundStore.getState().isMuted
    setMute(nextMuted)

    if (nextMuted) {
      rampGain(engine?.master, 0)
    } else {
      void initializeAudio().then(() => {
        rampGain(engine?.master, useSoundStore.getState().masterVolume)
      }).catch((error: unknown) => {
        setMute(true)
        console.warn('Audio initialization failed:', error)
      })
    }
  }, [initializeAudio, setMute])

  const sound = useMemo(() => ({
    isInitialized: engine !== null,
    initializeAudio,
    playAmbientTone,
    playEffectTone,
    playMusicTone,
    playSequence,
    setMasterVolume: (volume: number) => updateVolume(setMasterVolume, 'master', volume),
    setAmbientVolume: (volume: number) => updateVolume(setAmbientVolume, 'ambient', volume),
    setEffectsVolume: (volume: number) => updateVolume(setEffectsVolume, 'effects', volume),
    setMusicVolume: (volume: number) => updateVolume(setMusicVolume, 'music', volume),
    toggleMute,
    isMuted,
    masterVolume,
    ambientVolume,
    effectsVolume,
    musicVolume,
  }), [
    ambientVolume,
    effectsVolume,
    initializeAudio,
    isMuted,
    masterVolume,
    musicVolume,
    playAmbientTone,
    playEffectTone,
    playMusicTone,
    playSequence,
    setAmbientVolume,
    setEffectsVolume,
    setMasterVolume,
    setMusicVolume,
    toggleMute,
    updateVolume,
  ])

  return sound
}

const sceneSequences: Record<string, number[]> = {
  opening: [65.41, 82.41, 98, 130.81],
  hero: [110, 146.83, 164.81, 220],
  genesis: [130.81, 174.61, 196, 261.63],
  oracle: [73.42, 98, 123.47, 146.83],
  afterimage: [87.31, 116.54, 138.59, 174.61],
  finale: [146.83, 196, 220, 293.66],
}

export function useSceneSound(sceneId: string) {
  const { isInitialized, isMuted, playSequence } = useSoundManager()

  useEffect(() => {
    if (!isInitialized || isMuted) return

    const controller = new AbortController()
    const playSceneAmbient = () => {
      playSequence(
        sceneSequences[sceneId] ?? [],
        2000,
        sceneId === 'genesis' || sceneId === 'finale' ? 'triangle' : 'sine',
        0.05,
        controller.signal,
      )
    }

    playSceneAmbient()
    const interval = setInterval(playSceneAmbient, 15_000)

    return () => {
      controller.abort()
      clearInterval(interval)
    }
  }, [sceneId, isInitialized, isMuted, playSequence])

  return { isInitialized, isMuted }
}
