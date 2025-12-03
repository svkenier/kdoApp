import { useState, useEffect, type FormEvent } from 'react'
import {
  Box,
  TextField,
  Button,
  Typography,
  Alert,
  MenuItem,
  Paper,
} from '@mui/material'
import { useRegisterStudent } from '../hooks/useRegisterStudent'
import { useUpdateStudent } from '../hooks/useUpdateStudent'
import type { RegistrationData, TipoDocumento, GradoCinturon } from '../types'

interface RegistrationFormProps {
  editingStudent?: RegistrationData | null
  onCancelEdit?: () => void
}

const tiposDocumento: TipoDocumento[] = ['RUT', 'DNI', 'Pasaporte', 'Cédula']
const gradosCinturon: GradoCinturon[] = [
  'Cinta Blanca',
  'Cinta Amarilla',
  'Cinta Naranja',
  'Cinta Verde',
  'Cinta Azul',
  'Cinta Roja',
  'Cinta Negra',
]

export const RegistrationForm = ({ editingStudent, onCancelEdit }: RegistrationFormProps) => {
  const { mutate: registerStudent, isPending: isRegistering, isSuccess: isRegisterSuccess, isError: isRegisterError, error: registerError } = useRegisterStudent()
  const { mutate: updateStudent, isPending: isUpdating, isSuccess: isUpdateSuccess, isError: isUpdateError, error: updateError } = useUpdateStudent()
  
  const [formData, setFormData] = useState({
    nombreEscuela: '',
    nombreAlumno: '',
    apellidoAlumno: '',
    documento: '',
    tipoDocumento: 'RUT' as TipoDocumento,
    correoElectronico: '',
    edad: '',
    peso: '',
    gradoCinturon: 'Cinta Blanca' as GradoCinturon,
  })

  useEffect(() => {
    if (editingStudent) {
      setFormData({
        nombreEscuela: editingStudent.nombreEscuela,
        nombreAlumno: editingStudent.nombreAlumno,
        apellidoAlumno: editingStudent.apellidoAlumno,
        documento: editingStudent.documento,
        tipoDocumento: editingStudent.tipoDocumento,
        correoElectronico: editingStudent.correoElectronico,
        edad: String(editingStudent.edad),
        peso: String(editingStudent.peso),
        gradoCinturon: editingStudent.gradoCinturon,
      })
    }
  }, [editingStudent])

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    
    const dataToSubmit: Omit<RegistrationData, 'id'> = {
      ...formData,
      edad: Number(formData.edad),
      peso: Number(formData.peso),
      fechaInscripcion: editingStudent?.fechaInscripcion || new Date().toISOString(),
    }
    
    if (editingStudent?.id) {
      updateStudent({ ...dataToSubmit, id: editingStudent.id }, {
        onSuccess: () => {
          resetForm()
          onCancelEdit?.()
        }
      })
    } else {
      registerStudent(dataToSubmit, {
        onSuccess: () => {
          resetForm()
        }
      })
    }
  }

  const resetForm = () => {
    setFormData({
      nombreEscuela: '',
      nombreAlumno: '',
      apellidoAlumno: '',
      documento: '',
      tipoDocumento: 'RUT',
      correoElectronico: '',
      edad: '',
      peso: '',
      gradoCinturon: 'Cinta Blanca',
    })
  }

  const handleCancel = () => {
    resetForm()
    onCancelEdit?.()
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const isPending = isRegistering || isUpdating
  const isSuccess = isRegisterSuccess || isUpdateSuccess
  const isError = isRegisterError || isUpdateError
  const error = registerError || updateError

  return (
    <Paper elevation={1} sx={{ p: 4, mb: 6, borderRadius: 3 }}>
      <Typography variant="h5" component="h2" sx={{ mb: 3, fontWeight: 600 }}>
        {editingStudent ? 'Editar Estudiante' : 'Registro de Estudiante'}
      </Typography>
      
      {isSuccess && (
        <Alert severity="success" sx={{ mb: 3 }}>
          Estudiante {editingStudent ? 'actualizado' : 'registrado'} exitosamente
        </Alert>
      )}
      
      {isError && (
        <Alert severity="error" sx={{ mb: 3 }}>
          Error: {error?.message || `No se pudo ${editingStudent ? 'actualizar' : 'registrar'} el estudiante`}
        </Alert>
      )}
      
      <Box component="form" onSubmit={handleSubmit}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' }, gap: 3 }}>
          <TextField
            fullWidth
            label="Nombre de la Escuela"
            name="nombreEscuela"
            value={formData.nombreEscuela}
            onChange={handleChange}
            required
            placeholder="Ej: Escuela de Karate"
          />

          <TextField
            fullWidth
            label="Nombre del Alumno"
            name="nombreAlumno"
            value={formData.nombreAlumno}
            onChange={handleChange}
            required
            placeholder="Ej: Juan"
          />

          <TextField
            fullWidth
            label="Apellido del Alumno"
            name="apellidoAlumno"
            value={formData.apellidoAlumno}
            onChange={handleChange}
            required
            placeholder="Ej: Pérez"
          />

          <TextField
            fullWidth
            select
            label="Tipo de Documento"
            name="tipoDocumento"
            value={formData.tipoDocumento}
            onChange={handleChange}
            required
          >
            {tiposDocumento.map((tipo) => (
              <MenuItem key={tipo} value={tipo}>
                {tipo}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            fullWidth
            label="Número de Documento"
            name="documento"
            value={formData.documento}
            onChange={handleChange}
            required
            placeholder="Ej: 12345678-9"
          />

          <TextField
            fullWidth
            type="email"
            label="Correo Electrónico"
            name="correoElectronico"
            value={formData.correoElectronico}
            onChange={handleChange}
            required
            placeholder="Ej: alumno@email.com"
          />

          <TextField
            fullWidth
            type="number"
            label="Edad"
            name="edad"
            value={formData.edad}
            onChange={handleChange}
            required
            inputProps={{ min: 5, max: 100 }}
            placeholder="Ej: 15"
          />

          <TextField
            fullWidth
            type="number"
            label="Peso (kg)"
            name="peso"
            value={formData.peso}
            onChange={handleChange}
            required
            inputProps={{ min: 20, max: 200, step: 0.1 }}
            placeholder="Ej: 60.5"
          />

          <Box sx={{ gridColumn: { xs: '1', sm: '1 / -1' } }}>
            <TextField
              fullWidth
              select
              label="Grado de Cinturón"
              name="gradoCinturon"
              value={formData.gradoCinturon}
              onChange={handleChange}
              required
            >
              {gradosCinturon.map((grado) => (
                <MenuItem key={grado} value={grado}>
                  {grado}
                </MenuItem>
              ))}
            </TextField>
          </Box>
        </Box>

        <Box sx={{ display: 'flex', gap: 2, mt: 4 }}>
          <Button
            type="submit"
            variant="contained"
            fullWidth
            disabled={isPending}
            sx={{ py: 1.5, fontSize: '1rem', fontWeight: 600 }}
          >
            {isPending ? (editingStudent ? 'Actualizando...' : 'Registrando...') : (editingStudent ? 'Actualizar Estudiante' : 'Registrar Estudiante')}
          </Button>
          {editingStudent && (
            <Button
              type="button"
              variant="outlined"
              fullWidth
              onClick={handleCancel}
              disabled={isPending}
              sx={{ py: 1.5, fontSize: '1rem', fontWeight: 600 }}
            >
              Cancelar
            </Button>
          )}
        </Box>
      </Box>
    </Paper>
  )
}
