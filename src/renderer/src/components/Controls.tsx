interface ControlsProps {
  isFocusing: boolean
  isPaused: boolean
  onStart: () => void
  onPauseResume: () => void
  onStop: () => void
}

export function Controls({
  isFocusing,
  isPaused,
  onStart,
  onPauseResume,
  onStop
}: ControlsProps): React.JSX.Element {
  if (!isFocusing) {
    return (
      <button className="btn btn-primary" onClick={onStart}>
        Start Focus Session
      </button>
    )
  }

  return (
    <div className="button-group">
      <button className="btn btn-secondary" onClick={onPauseResume}>
        {isPaused ? 'Resume' : 'Pause'}
      </button>
      <button className="btn btn-danger" onClick={onStop}>
        Stop
      </button>
    </div>
  )
}
