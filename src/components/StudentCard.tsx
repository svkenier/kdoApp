import { useState } from 'react'
import { Card, CardContent, CardActions, Box, Typography, Chip, Button } from '@mui/material'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import type { RegistrationData } from '../types'
import { useDeleteStudent } from '../hooks/useDeleteStudent'
import { ConfirmModal } from './ConfirmModal'

interface StudentCardProps {
  student: RegistrationData
  onEdit: (student: RegistrationData) => void
}

const getBeltColor = (grade: string): string => {
  const colors: Record<string, string> = {
    'Cinta Blanca': '#ffffff',
    'Cinta Amarilla': '#f4c430',
    'Cinta Naranja': '#ff8c00',
    'Cinta Verde': '#32cd32',
    'Cinta Azul': '#4169e1',
    'Cinta Roja': '#dc143c',
    'Cinta Negra': '#1a1a1a',
  }
  return colors[grade] || '#cccccc'
}

export const StudentCard = ({ student, onEdit }: StudentCardProps) => {
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const { mutate: deleteStudent, isPending } = useDeleteStudent()

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const handleDelete = () => {
    if (student.id) {
      deleteStudent(student.id, {
        onSuccess: () => {
          setShowDeleteModal(false)
        }
      })
    }
  }

  return (
    <>
      <Card
        elevation={1}
        sx={{
          borderRadius: 3,
          transition: 'all 0.2s ease',
          border: 1,
          borderColor: 'divider',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: 4,
            borderColor: 'primary.main',
          },
        }}
      >
        <Box
          sx={{
            bgcolor: 'action.hover',
            p: 3,
            borderBottom: 1,
            borderColor: 'divider',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 2,
          }}
        >
          <Typography variant="h6" component="h3" sx={{ fontWeight: 600 }}>
            {student.nombreAlumno} {student.apellidoAlumno}
          </Typography>
          <Chip
            label={student.gradoCinturon}
            sx={{
              bgcolor: getBeltColor(student.gradoCinturon),
              color: student.gradoCinturon === 'Cinta Blanca' ? '#4a4a4a' : 'white',
              fontWeight: 600,
              textShadow: student.gradoCinturon === 'Cinta Blanca' ? 'none' : '0 2px 3px rgba(0,0,0,0.3)',
              boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
            }}
          />
        </Box>
        
        <CardContent sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', pb: 1.5, borderBottom: 1, borderColor: 'divider' }}>
              <Typography variant="body2" color="text.secondary" fontWeight={500}>
                Escuela:
              </Typography>
              <Typography variant="body2">
                {student.nombreEscuela}
              </Typography>
            </Box>
            
            <Box sx={{ display: 'flex', justifyContent: 'space-between', pb: 1.5, borderBottom: 1, borderColor: 'divider' }}>
              <Typography variant="body2" color="text.secondary" fontWeight={500}>
                Documento:
              </Typography>
              <Typography variant="body2">
                {student.tipoDocumento}: {student.documento}
              </Typography>
            </Box>
            
            <Box sx={{ display: 'flex', justifyContent: 'space-between', pb: 1.5, borderBottom: 1, borderColor: 'divider' }}>
              <Typography variant="body2" color="text.secondary" fontWeight={500}>
                Email:
              </Typography>
              <Typography variant="body2">
                {student.correoElectronico}
              </Typography>
            </Box>
            
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: 2,
                p: 2.5,
                bgcolor: 'action.hover',
                borderRadius: 2,
                mt: 1,
              }}
            >
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="caption" color="text.secondary" fontWeight={500}>
                  Edad
                </Typography>
                <Typography variant="h5" color="primary.main" fontWeight={700}>
                  {student.edad}
                </Typography>
              </Box>
              
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="caption" color="text.secondary" fontWeight={500}>
                  Peso
                </Typography>
                <Typography variant="h5" color="primary.main" fontWeight={700}>
                  {student.peso} kg
                </Typography>
              </Box>
            </Box>
            
            <Box sx={{ pt: 2, borderTop: 1, borderColor: 'divider' }}>
              <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center' }}>
                📅 Inscrito: {formatDate(student.fechaInscripcion)}
              </Typography>
            </Box>
          </Box>
        </CardContent>

        <CardActions sx={{ p: 2, pt: 0, gap: 1.5 }}>
          <Button
            variant="contained"
            startIcon={<EditIcon />}
            onClick={() => onEdit(student)}
            fullWidth
            sx={{ py: 1 }}
          >
            Editar
          </Button>
          <Button
            variant="contained"
            color="error"
            startIcon={<DeleteIcon />}
            onClick={() => setShowDeleteModal(true)}
            fullWidth
            sx={{ py: 1 }}
          >
            Eliminar
          </Button>
        </CardActions>
      </Card>

      <ConfirmModal
        isOpen={showDeleteModal}
        title="Confirmar eliminación"
        message={`¿Estás seguro de que deseas eliminar a ${student.nombreAlumno} ${student.apellidoAlumno}? Esta acción no se puede deshacer.`}
        onConfirm={handleDelete}
        onCancel={() => setShowDeleteModal(false)}
        isLoading={isPending}
      />
    </>
  )
}
