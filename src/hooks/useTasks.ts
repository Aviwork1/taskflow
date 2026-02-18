import { useMutation, useQueryClient } from '@tanstack/react-query'
import { TaskWithUser } from '@/types'

export function useCreateTask() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: async (data: { title: string; description?: string; columnId: string; order: number }) => {
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })
      if (!res.ok) throw new Error('Failed to create task')
      return res.json() as Promise<TaskWithUser>
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['boards'] })
    }
  })
}

export function useUpdateTask() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: async (data: { id: string; title?: string; description?: string; columnId?: string; order?: number }) => {
      const res = await fetch('/api/tasks', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })
      if (!res.ok) throw new Error('Failed to update task')
      return res.json() as Promise<TaskWithUser>
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['boards'] })
    }
  })
}

export function useDeleteTask() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: async (taskId: string) => {
      const res = await fetch(`/api/tasks?id=${taskId}`, {
        method: 'DELETE'
      })
      if (!res.ok) throw new Error('Failed to delete task')
      return res.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['boards'] })
    }
  })
}

export function useCreateColumn() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: async (data: { name: string; boardId: string; order: number }) => {
      const res = await fetch('/api/columns', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })
      if (!res.ok) throw new Error('Failed to create column')
      return res.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['boards'] })
    }
  })
}

export function useUpdateColumn() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: async (data: { id: string; name?: string; order?: number }) => {
      const res = await fetch('/api/columns', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })
      if (!res.ok) throw new Error('Failed to update column')
      return res.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['boards'] })
    }
  })
}

export function useDeleteColumn() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: async (columnId: string) => {
      const res = await fetch(`/api/columns?id=${columnId}`, {
        method: 'DELETE'
      })
      if (!res.ok) throw new Error('Failed to delete column')
      return res.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['boards'] })
    }
  })
}
