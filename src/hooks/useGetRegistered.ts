import { useQuery } from '@tanstack/react-query'
import type { RegistrationData } from '../types'
import { endpoints } from '../config'

// Función para hacer el fetch de datos
const fetchRegisteredUsers = async (): Promise<RegistrationData[]> => {
  const response = await fetch(endpoints.students)
  
  if (!response.ok) {
    throw new Error('Error al obtener los estudiantes registrados')
  }
  
  return response.json()
}

// Hook personalizado usando TanStack Query
export const useGetRegistered = () => {
  return useQuery({
    queryKey: ['registered-students'],
    queryFn: fetchRegisteredUsers,
    staleTime: 1000 * 60 * 5, // Los datos se consideran frescos por 5 minutos
    retry: 3, // Reintentar 3 veces en caso de error
  })
}
