import { palette } from './palette'

export const lightColors = {
  background: '#ffffff',
  text: '#000000',
  secondaryText: '#00000059',
  foreground: '#e0e0e0',
  foregroundTransparent: '#0000001f',
  foregroundBlur: '#80808033',
  gradientBlur: '#ffffffb3',
  border: '#0000000c',
  ...palette,
} as const
