import { create } from 'zustand'
import { BoardWithColumns } from '@/types'

interface BoardStore {
  boards: BoardWithColumns[]
  currentBoard: BoardWithColumns | null
  setBoards: (boards: BoardWithColumns[]) => void
  setCurrentBoard: (board: BoardWithColumns | null) => void
  addBoard: (board: BoardWithColumns) => void
  updateBoard: (board: BoardWithColumns) => void
  removeBoard: (id: string) => void
}

export const useBoardStore = create<BoardStore>((set) => ({
  boards: [],
  currentBoard: null,
  setBoards: (boards) => set({ boards }),
  setCurrentBoard: (board) => set({ currentBoard: board }),
  addBoard: (board) => set((state) => ({ boards: [...state.boards, board] })),
  updateBoard: (board) =>
    set((state) => ({
      boards: state.boards.map((b) => (b.id === board.id ? board : b)),
      currentBoard: state.currentBoard?.id === board.id ? board : state.currentBoard,
    })),
  removeBoard: (id) =>
    set((state) => ({
      boards: state.boards.filter((b) => b.id !== id),
      currentBoard: state.currentBoard?.id === id ? null : state.currentBoard,
    })),
}))
