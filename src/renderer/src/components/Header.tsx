interface HeaderProps {
  isFocusing: boolean
  isPaused: boolean
}

export function Header({ isFocusing, isPaused }: HeaderProps): React.JSX.Element {
  const getStatusText = (): string => {
    if (!isFocusing) return 'Ready to concentrate?'
    if (isPaused) return 'Paused'
    return 'Stay focused!'
  }

  return (
    <header className="popup-header">
      <h1>Focus Mode</h1>
      <p>{getStatusText()}</p>
    </header>
  )
}
