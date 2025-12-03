import { createTheme, type ThemeOptions } from '@mui/material/styles'

const getDesignTokens = (mode: 'light' | 'dark'): ThemeOptions => ({
  palette: {
    mode,
    ...(mode === 'light'
      ? {
          // Light mode colors
          primary: {
            main: '#6366f1',
            dark: '#4f46e5',
          },
          secondary: {
            main: '#ec4899',
          },
          error: {
            main: '#ef4444',
          },
          success: {
            main: '#10b981',
          },
          background: {
            default: '#f8fafc',
            paper: '#ffffff',
          },
          text: {
            primary: '#1e293b',
            secondary: '#64748b',
          },
        }
      : {
          // Dark mode colors
          primary: {
            main: '#818cf8', // Lighter primary for dark mode
            dark: '#6366f1',
          },
          secondary: {
            main: '#f472b6', // Lighter secondary for dark mode
          },
          error: {
            main: '#f87171',
          },
          success: {
            main: '#34d399',
          },
          background: {
            default: '#0f172a', // Dark blue-gray background
            paper: '#1e293b',   // Slightly lighter for cards
          },
          text: {
            primary: '#f8fafc', // Almost white
            secondary: '#cbd5e1', // Light gray
          },
        }),
  },
  typography: {
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif",
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            '& fieldset': {
              borderWidth: 2,
            },
          },
        },
      },
    },
  },
})

export const createAppTheme = (mode: 'light' | 'dark') => {
  return createTheme(getDesignTokens(mode))
}
