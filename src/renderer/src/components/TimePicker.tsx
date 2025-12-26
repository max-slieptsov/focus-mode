interface TimePickerProps {
  minutes: number
  onAdjust: (delta: number) => void
  onPresetClick: (preset: number) => void
  minMinutes: number
  maxMinutes: number
  presets: number[]
}

export function TimePicker({
  minutes,
  onAdjust,
  onPresetClick,
  minMinutes,
  maxMinutes,
  presets
}: TimePickerProps): React.JSX.Element {
  return (
    <>
      <div className="time-picker">
        <button
          className="time-adjust"
          onClick={() => onAdjust(-5)}
          disabled={minutes <= minMinutes}
        >
          −5
        </button>
        <button
          className="time-adjust"
          onClick={() => onAdjust(-1)}
          disabled={minutes <= minMinutes}
        >
          −1
        </button>
        <div className="time-display">
          <span className="time-value">{minutes}</span>
          <span className="time-unit">min</span>
        </div>
        <button
          className="time-adjust"
          onClick={() => onAdjust(1)}
          disabled={minutes >= maxMinutes}
        >
          +1
        </button>
        <button
          className="time-adjust"
          onClick={() => onAdjust(5)}
          disabled={minutes >= maxMinutes}
        >
          +5
        </button>
      </div>

      <div className="presets">
        {presets.map((preset) => (
          <button
            key={preset}
            className={`preset-btn ${minutes === preset ? 'active' : ''}`}
            onClick={() => onPresetClick(preset)}
          >
            {preset}
          </button>
        ))}
      </div>
    </>
  )
}
