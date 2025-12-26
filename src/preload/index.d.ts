import { ElectronAPI } from '@electron-toolkit/preload'

interface FocusModeAPI {
  updateTrayTimer: (timeString: string) => void
  clearTrayTimer: () => void
}

declare global {
  interface Window {
    electron: ElectronAPI
    api: FocusModeAPI
  }
}
