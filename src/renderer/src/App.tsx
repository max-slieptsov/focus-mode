import { useState } from 'react'

function App(): React.JSX.Element {
  const [isFocusing, setIsFocusing] = useState(false)
  const [timeRemaining, setTimeRemaining] = useState('25:00')

  const handleStartFocus = (): void => {
    setIsFocusing(true)
    // TODO: Implement timer logic
  }

  const handleStopFocus = (): void => {
    setIsFocusing(false)
    setTimeRemaining('25:00')
  }

  return (
    <div className="popup-container">
      <header className="popup-header">
        <h1>Focus Mode</h1>
        <p>{isFocusing ? 'Stay focused!' : 'Ready to concentrate?'}</p>
      </header>

      <main className="popup-content">
        <div className="status-card">
          <div className="label">Time Remaining</div>
          <div className="value">{timeRemaining}</div>
        </div>

        {!isFocusing ? (
          <button className="btn btn-primary" onClick={handleStartFocus}>
            Start Focus Session
          </button>
        ) : (
          <button className="btn btn-secondary" onClick={handleStopFocus}>
            End Session
          </button>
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
