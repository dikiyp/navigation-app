import { base } from './base'
import { darkColors } from './colors/dark'
import { lightColors } from './colors/light'

export const themes = {
  light: {
    colors: lightColors,
    ...base,
  },
  dark: {
    colors: darkColors,
    ...base,
  },
} as const
