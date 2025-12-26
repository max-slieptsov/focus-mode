import { useState, useEffect, useRef, useCallback } from 'react'

const FOCUS_DURATION = 25 * 60 // 25 minutes in seconds

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
}

function App(): React.JSX.Element {
  const [isFocusing, setIsFocusing] = useState(false)
  const [secondsLeft, setSecondsLeft] = useState(FOCUS_DURATION)
  const [isPaused, setIsPaused] = useState(false)
  const intervalRef = useRef<number | null>(null)

  const clearTimer = useCallback(() => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [])

  const startTimer = useCallback(() => {
    clearTimer()
    intervalRef.current = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearTimer()
          setIsFocusing(false)
          setIsPaused(false)
          window.api.clearTrayTimer()
          return FOCUS_DURATION
        }
        return prev - 1
      })
    }, 1000)
  }, [clearTimer])

  const handleStartFocus = (): void => {
    setIsFocusing(true)
    setIsPaused(false)
    setSecondsLeft(FOCUS_DURATION)
    startTimer()
  }

  const handlePauseResume = (): void => {
    if (isPaused) {
      startTimer()
      setIsPaused(false)
    } else {
      clearTimer()
      setIsPaused(true)
    }
  }

  const handleStopFocus = (): void => {
    clearTimer()
    setIsFocusing(false)
    setIsPaused(false)
    setSecondsLeft(FOCUS_DURATION)
    window.api.clearTrayTimer()
  }

  useEffect(() => {
    if (isFocusing) {
      window.api.updateTrayTimer(formatTime(secondsLeft))
    }
  }, [secondsLeft, isFocusing])

  useEffect(() => {
    return () => {
      clearTimer()
      window.api.clearTrayTimer()
    }
  }, [clearTimer])

  const progress = ((FOCUS_DURATION - secondsLeft) / FOCUS_DURATION) * 100

  return (
    <div className="popup-container">
      <header className="popup-header">
        <h1>Focus Mode</h1>
        <p>{!isFocusing ? 'Ready to concentrate?' : isPaused ? 'Paused' : 'Stay focused!'}</p>
      </header>

      <main className="popup-content">
        <div className="status-card">
          <div className="label">Time Remaining</div>
          <div className="value">{formatTime(secondsLeft)}</div>
          {isFocusing && (
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>
          )}
        </div>

        {!isFocusing ? (
          <button className="btn btn-primary" onClick={handleStartFocus}>
            Start Focus Session
          </button>
        ) : (
          <div className="button-group">
            <button className="btn btn-secondary" onClick={handlePauseResume}>
              {isPaused ? 'Resume' : 'Pause'}
            </button>
            <button className="btn btn-danger" onClick={handleStopFocus}>
              Stop
            </button>
          </div>
        )}
      </main>

      <footer className="popup-footer">
        <span className="footer-hint">
          Press <kbd>⌘</kbd> + <kbd>Q</kbd> to quit
        </span>
      </footer>
    </div>
  )
}

export default App
