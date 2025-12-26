import { app, BrowserWindow, Tray, nativeImage, screen, ipcMain } from 'electron'
import { join } from 'path'
import { electronApp, optimizer, is } from '@electron-toolkit/utils'

let tray: Tray | null = null
let popupWindow: BrowserWindow | null = null

const TRAY_ICON_PATH = join(__dirname, '../../resources/trayIconTemplate.png')

function updateTrayTitle(title: string): void {
  if (!tray) return
  tray.setTitle(title)
}

function createPopupWindow(): BrowserWindow {
  const window = new BrowserWindow({
    width: 320,
    height: 400,
    show: false,
    frame: false,
    resizable: false,
    movable: false,
    minimizable: false,
    maximizable: false,
    closable: false,
    alwaysOnTop: true,
    skipTaskbar: true,
    transparent: true,
    hasShadow: true,
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false,
      contextIsolation: true,
      nodeIntegration: false
    }
  })

  window.on('blur', () => {
    window.hide()
  })

  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    window.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    window.loadFile(join(__dirname, '../renderer/index.html'))
  }

  return window
}

function getWindowPosition(): { x: number; y: number } {
  if (!tray || !popupWindow) return { x: 0, y: 0 }

  const trayBounds = tray.getBounds()
  const windowBounds = popupWindow.getBounds()
  const display = screen.getDisplayMatching(trayBounds)

  let x = Math.round(trayBounds.x + trayBounds.width / 2 - windowBounds.width / 2)

  const y = Math.round(trayBounds.y + trayBounds.height + 4)

  if (x + windowBounds.width > display.bounds.x + display.bounds.width) {
    x = display.bounds.x + display.bounds.width - windowBounds.width
  }
  if (x < display.bounds.x) {
    x = display.bounds.x
  }

  return { x, y }
}

function toggleWindow(): void {
  if (!popupWindow) return

  if (popupWindow.isVisible()) {
    popupWindow.hide()
  } else {
    const { x, y } = getWindowPosition()
    popupWindow.setPosition(x, y, false)
    popupWindow.show()
    popupWindow.focus()
  }
}

function createTray(): void {
  const icon = nativeImage.createFromPath(TRAY_ICON_PATH)

  icon.setTemplateImage(true)

  tray = new Tray(icon)
  tray.setToolTip('Focus Mode')

  tray.on('click', () => {
    toggleWindow()
  })
}

if (process.platform === 'darwin') {
  app.dock.hide()
}

app.whenReady().then(() => {
  electronApp.setAppUserModelId('com.focusmode.app')

  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  ipcMain.on('timer:update', (_event, timeString: string) => {
    updateTrayTitle(timeString)
  })

  ipcMain.on('timer:clear', () => {
    updateTrayTitle('')
  })

  createTray()
  popupWindow = createPopupWindow()
})

app.on('window-all-closed', () => {})

app.on('before-quit', () => {
  if (popupWindow) {
    popupWindow.destroy()
  }
})
