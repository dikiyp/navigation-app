import { palette } from './palette'

export const darkColors = {
  background: '#000000',
  text: '#ffffff',
  secondaryText: '#ffffff59',
  foreground: '#1f1f1f',
  foregroundTransparent: '#ffffff1f',
  foregroundBlur: '#80808033',
  gradientBlur: '#000000b3',
  border: '#ffffff0c',
  ...palette,
} as const
