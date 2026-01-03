import { opacity } from './opacity'
import { fontFamily } from './typography'

export const base = {
  spacing: (v: number) => v * 8,
  fontSize: (v: number) => v * 8,
  fontFamily,
  radius: (v: number) => v * 8,
  opacity,
} as const
