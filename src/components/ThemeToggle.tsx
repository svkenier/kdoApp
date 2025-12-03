import { IconButton } from '@mui/material'
import LightModeIcon from '@mui/icons-material/LightMode'
import DarkModeIcon from '@mui/icons-material/DarkMode'

interface ThemeToggleProps {
  toggleTheme: () => void
  mode: 'light' | 'dark'
}

export const ThemeToggle = ({ toggleTheme, mode }: ThemeToggleProps) => {
  return (
    <IconButton
      onClick={toggleTheme}
      aria-label="Toggle theme"
      title={mode === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
      sx={{
        position: 'absolute',
        top: 32,
        right: 32,
        width: 50,
        height: 50,
        border: 2,
        borderColor: 'divider',
        bgcolor: 'background.paper',
        zIndex: 1300,
        transition: 'all 0.3s ease',
        '&:hover': {
          transform: 'scale(1.1)',
          borderColor: 'primary.main',
          '& svg': {
            transform: 'rotate(20deg)',
          },
        },
        '&:active': {
          transform: 'scale(0.95)',
        },
      }}
    >
      {mode === 'dark' ? (
        <LightModeIcon sx={{ transition: 'transform 0.3s ease' }} />
      ) : (
        <DarkModeIcon sx={{ transition: 'transform 0.3s ease' }} />
      )}
    </IconButton>
  )
}
