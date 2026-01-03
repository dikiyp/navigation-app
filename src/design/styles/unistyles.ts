import { StyleSheet } from 'react-native-unistyles'
import { breakpoints } from '../breakpoints'
import { themes } from '../themes'

type AppBreakpoints = typeof breakpoints
type AppThemes = typeof themes

declare module 'react-native-unistyles' {
  export interface UnistylesBreakpoints extends AppBreakpoints {}
  export interface UnistylesThemes extends AppThemes {}
}

StyleSheet.configure({
  settings: { initialTheme: 'light' },
  breakpoints,
  themes,
})
