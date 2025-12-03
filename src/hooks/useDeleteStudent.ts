import { useMutation, useQueryClient } from '@tanstack/react-query'
import { endpoints } from '../config'

// Función para eliminar un estudiante
const deleteStudent = async (id: number): Promise<void> => {
  const response = await fetch(`${endpoints.students}/${id}`, {
    method: 'DELETE',
  })

  if (!response.ok) {
    throw new Error('Error al eliminar el estudiante')
  }
}

// Hook personalizado para eliminar estudiantes
export const useDeleteStudent = () => {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: deleteStudent,
    onSuccess: () => {
      // Invalidar y refrescar la lista de estudiantes
      queryClient.invalidateQueries({ queryKey: ['registered-students'] })
    },
  })
}
