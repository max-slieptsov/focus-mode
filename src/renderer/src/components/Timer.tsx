import { formatTime } from '../utils/time'

interface TimerProps {
  secondsLeft: number
  totalSeconds: number
}

export function Timer({ secondsLeft, totalSeconds }: TimerProps): React.JSX.Element {
  const progress = ((totalSeconds - secondsLeft) / totalSeconds) * 100

  return (
    <div className="status-card">
      <div className="label">Time Remaining</div>
      <div className="value">{formatTime(secondsLeft)}</div>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>
    </div>
  )
}
