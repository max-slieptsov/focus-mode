import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { TimePicker } from './components/TimePicker'
import { Timer } from './components/Timer'
import { Controls } from './components/Controls'
import { useTimer } from './hooks/useTimer'

const PRESET_DURATIONS = [15, 25, 45, 60]
const MIN_MINUTES = 1
const MAX_MINUTES = 120
const DEFAULT_MINUTES = 25

function App(): React.JSX.Element {
  const {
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
  } = useTimer({ initialMinutes: DEFAULT_MINUTES })

  return (
    <div className="popup-container">
      <Header isFocusing={isFocusing} isPaused={isPaused} />

      <main className="popup-content">
        {!isFocusing && (
          <TimePicker
            minutes={minutes}
            onAdjust={adjustMinutes}
            onPresetClick={setPreset}
            minMinutes={MIN_MINUTES}
            maxMinutes={MAX_MINUTES}
            presets={PRESET_DURATIONS}
          />
        )}

        {isFocusing && <Timer secondsLeft={secondsLeft} totalSeconds={selectedDuration} />}

        <Controls
          isFocusing={isFocusing}
          isPaused={isPaused}
          onStart={start}
          onPauseResume={pauseResume}
          onStop={stop}
        />
      </main>

      <Footer />
    </div>
  )
}

export default App
