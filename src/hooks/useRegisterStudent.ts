import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { RegistrationData } from '../types'
import { endpoints } from '../config'

// Función para registrar un estudiante
const registerStudent = async (data: Omit<RegistrationData, 'id'>): Promise<RegistrationData> => {
  const response = await fetch(endpoints.students, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    throw new Error('Error al registrar el estudiante')
  }

  return response.json()
}

// Hook personalizado para registrar estudiantes
export const useRegisterStudent = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: registerStudent,
    onSuccess: () => {
      // Invalidar y refrescar la lista de estudiantes
      queryClient.invalidateQueries({ queryKey: ['registered-students'] })
    },
  })
}
