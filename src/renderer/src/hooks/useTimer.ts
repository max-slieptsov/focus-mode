import { useState, useRef, useCallback, useEffect } from 'react'
import { formatTime } from '../utils/time'

interface UseTimerOptions {
  initialMinutes: number
}

interface UseTimerReturn {
  isFocusing: boolean
  isPaused: boolean
  minutes: number
  secondsLeft: number
  selectedDuration: number
  adjustMinutes: (delta: number) => void
  setPreset: (preset: number) => void
  start: () => void
  pauseResume: () => void
  stop: () => void
}

const MIN_MINUTES = 1
const MAX_MINUTES = 120

export function useTimer({ initialMinutes }: UseTimerOptions): UseTimerReturn {
  const [isFocusing, setIsFocusing] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [minutes, setMinutes] = useState(initialMinutes)
  const [secondsLeft, setSecondsLeft] = useState(initialMinutes * 60)
  const intervalRef = useRef<number | null>(null)

  const selectedDuration = minutes * 60

  const clearTimer = useCallback(() => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [])

  const startInterval = useCallback(() => {
    clearTimer()
    intervalRef.current = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearTimer()
          setIsFocusing(false)
          setIsPaused(false)
          window.api.clearTrayTimer()
          return minutes * 60
        }
        return prev - 1
      })
    }, 1000)
  }, [clearTimer, minutes])

  const adjustMinutes = useCallback(
    (delta: number): void => {
      const newValue = Math.max(MIN_MINUTES, Math.min(MAX_MINUTES, minutes + delta))
      setMinutes(newValue)
      if (!isFocusing) {
        setSecondsLeft(newValue * 60)
      }
    },
    [minutes, isFocusing]
  )

  const setPreset = useCallback(
    (preset: number): void => {
      setMinutes(preset)
      if (!isFocusing) {
        setSecondsLeft(preset * 60)
      }
    },
    [isFocusing]
  )

  const start = useCallback((): void => {
    setIsFocusing(true)
    setIsPaused(false)
    setSecondsLeft(selectedDuration)
    startInterval()
  }, [selectedDuration, startInterval])

  const pauseResume = useCallback((): void => {
    if (isPaused) {
      startInterval()
      setIsPaused(false)
    } else {
      clearTimer()
      setIsPaused(true)
    }
  }, [isPaused, startInterval, clearTimer])

  const stop = useCallback((): void => {
    clearTimer()
    setIsFocusing(false)
    setIsPaused(false)
    setSecondsLeft(selectedDuration)
    window.api.clearTrayTimer()
  }, [clearTimer, selectedDuration])

  // Update tray timer
  useEffect(() => {
    if (isFocusing) {
      window.api.updateTrayTimer(formatTime(secondsLeft))
    }
  }, [secondsLeft, isFocusing])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      clearTimer()
      window.api.clearTrayTimer()
    }
  }, [clearTimer])

  return {
    isFocusing,
    isPaused,
    minutes,
    secondsLeft,
    selectedDuration,
    adjustMinutes,
    setPreset,
    start,
    pauseResume,
    stop
  }
}
