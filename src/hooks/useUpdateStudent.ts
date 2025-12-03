import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { RegistrationData } from '../types'
import { endpoints } from '../config'

// Función para actualizar un estudiante
const updateStudent = async (data: RegistrationData): Promise<RegistrationData> => {
  const response = await fetch(`${endpoints.students}/${data.id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    throw new Error('Error al actualizar el estudiante')
  }

  return response.json()
}

// Hook personalizado para actualizar estudiantes
export const useUpdateStudent = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: updateStudent,
    onSuccess: () => {
      // Invalidar y refrescar la lista de estudiantes
      queryClient.invalidateQueries({ queryKey: ['registered-students'] })
    },
  })
}
