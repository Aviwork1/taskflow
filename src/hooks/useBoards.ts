import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { BoardWithColumns } from '@/types'

export function useBoards() {
  return useQuery({
    queryKey: ['boards'],
    queryFn: async () => {
      const res = await fetch('/api/boards')
      if (!res.ok) throw new Error('Failed to fetch boards')
      return res.json() as Promise<BoardWithColumns[]>
    }
  })
}

export function useBoard(boardId: string) {
  return useQuery({
    queryKey: ['board', boardId],
    queryFn: async () => {
      const res = await fetch(`/api/boards/${boardId}`)
      if (!res.ok) throw new Error('Failed to fetch board')
      return res.json() as Promise<BoardWithColumns>
    },
    enabled: !!boardId
  })
}

export function useCreateBoard() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: async (data: { name: string; color?: string }) => {
      const res = await fetch('/api/boards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })
      if (!res.ok) throw new Error('Failed to create board')
      return res.json() as Promise<BoardWithColumns>
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['boards'] })
    }
  })
}

export function useUpdateBoard() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: async (data: { boardId: string; name?: string; color?: string }) => {
      const res = await fetch(`/api/boards/${data.boardId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })
      if (!res.ok) throw new Error('Failed to update board')
      return res.json()
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['boards'] })
      queryClient.invalidateQueries({ queryKey: ['board', variables.boardId] })
    }
  })
}

export function useDeleteBoard() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: async (boardId: string) => {
      const res = await fetch(`/api/boards/${boardId}`, {
        method: 'DELETE'
      })
      if (!res.ok) throw new Error('Failed to delete board')
      return res.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['boards'] })
    }
  })
}
