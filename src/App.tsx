import { useState } from 'react'
import { Container, Typography, Box } from '@mui/material'
import { useGetRegistered } from './hooks/useGetRegistered'
import { RegistrationForm } from './components/RegistrationForm'
import { StudentCard } from './components/StudentCard'
import { ThemeToggle } from './components/ThemeToggle'
import type { RegistrationData } from './types'

interface AppProps {
  toggleTheme: () => void
  mode: 'light' | 'dark'
}

function App({ toggleTheme, mode }: AppProps) {
  const { data, isLoading, error } = useGetRegistered()
  const [editingStudent, setEditingStudent] = useState<RegistrationData | null>(null)

  const handleEdit = (student: RegistrationData) => {
    setEditingStudent(student)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleCancelEdit = () => {
    setEditingStudent(null)
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: 'background.default',
        color: 'text.primary',
        transition: 'background-color 0.3s ease, color 0.3s ease',
      }}
    >
      <Container maxWidth="lg" sx={{ position: 'relative', py: 4 }}>
        <ThemeToggle toggleTheme={toggleTheme} mode={mode} />
        
        <Typography
          variant="h3"
          component="h1"
          sx={{
            fontWeight: 700,
            textAlign: 'center',
            mb: 4,
            position: 'relative',
            '&::after': {
              content: '""',
              display: 'block',
              width: 60,
              height: 4,
              background: 'linear-gradient(90deg, #6366f1, #ec4899)',
              margin: '1rem auto 0',
              borderRadius: 1,
            },
          }}
        >
          Sistema de Registro de Estudiantes
        </Typography>
        
        <RegistrationForm 
          editingStudent={editingStudent}
          onCancelEdit={handleCancelEdit}
        />
        
        <Box sx={{ mt: 6 }}>
          <Typography variant="h4" component="h2" sx={{ textAlign: 'center', mb: 4, fontWeight: 600 }}>
            Estudiantes Registrados
          </Typography>
          
          {isLoading && (
            <Typography sx={{ textAlign: 'center', py: 6, color: 'text.secondary' }}>
              Cargando datos...
            </Typography>
          )}
          
          {error && (
            <Typography sx={{ textAlign: 'center', py: 6, color: 'error.main' }}>
              Error: {error.message}
            </Typography>
          )}
          
          {!isLoading && !error && data && data.length === 0 && (
            <Typography sx={{ textAlign: 'center', py: 6, color: 'text.secondary' }}>
              No hay estudiantes registrados aún. ¡Registra el primero!
            </Typography>
          )}
          
          {data && data.length > 0 && (
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
                gap: 3,
              }}
            >
              {data.map((student) => (
                <StudentCard 
                  key={student.id} 
                  student={student}
                  onEdit={handleEdit}
                />
              ))}
            </Box>
          )}
        </Box>
      </Container>
    </Box>
  )
}

export default App
