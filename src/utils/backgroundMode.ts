export type BackgroundMode = 'full' | 'calm' | 'off'
export type ColorTheme = 'dark' | 'light'

export function getEffectiveBackgroundMode(preference: BackgroundMode, pathname: string): BackgroundMode {
  return /(^|\/)quiz\/?$/.test(pathname) ? 'calm' : preference
}

/** Atom scene is allowed only on the loading page and the module chooser. */
export function isAtomScenePath(pathname: string): boolean {
  return pathname === '/' || pathname === '/gateway'
}
