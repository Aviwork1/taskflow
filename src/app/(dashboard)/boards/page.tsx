'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Plus, Trash2, Palette, Sparkles } from 'lucide-react'
import { useBoards, useCreateBoard, useDeleteBoard } from '@/hooks/useBoards'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

const BOARD_COLORS = [
  '#06b6d4', '#0ea5e9', '#14b8a6', '#10b981',
  '#f97316', '#eab308', '#ec4899', '#ef4444',
  '#8b5cf6', '#6366f1', '#22c55e', '#f59e0b'
]

export default function BoardsPage() {
  const { data: boards, isLoading } = useBoards()
  const createBoard = useCreateBoard()
  const deleteBoard = useDeleteBoard()
  const [isCreating, setIsCreating] = useState(false)
  const [newBoardName, setNewBoardName] = useState('')
  const [selectedColor, setSelectedColor] = useState(BOARD_COLORS[0])

  const handleCreateBoard = async () => {
    if (!newBoardName.trim()) return

    await createBoard.mutateAsync({ name: newBoardName, color: selectedColor })
    setNewBoardName('')
    setIsCreating(false)
  }

  const handleDeleteBoard = async (e: React.MouseEvent, boardId: string) => {
    e.preventDefault()
    e.stopPropagation()
    if (confirm('Are you sure you want to delete this board?')) {
      await deleteBoard.mutateAsync(boardId)
    }
  }

  return (
    <div className="relative min-h-screen px-4 py-8 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 animate-fade-up">
          <div>
            <h1 className="text-4xl font-black tracking-tight text-slate-900">Command Boards</h1>
            <p className="mt-2 text-slate-600">Launch and track every initiative from one visual workspace.</p>
          </div>
          <Button onClick={() => setIsCreating(true)} className="gap-2">
            <Plus className="h-4 w-4" />
            New Board
          </Button>
        </div>

        {isCreating && (
          <Card className="glass-panel mb-8 animate-fade-up">
            <CardContent className="pt-6">
              <div className="space-y-4">
                <Input
                  placeholder="Board name"
                  value={newBoardName}
                  onChange={(e) => setNewBoardName(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleCreateBoard()}
                  className="bg-white/80"
                  autoFocus
                />
                <div className="flex flex-wrap items-center gap-3">
                  <Palette className="h-4 w-4 text-slate-500" />
                  <div className="flex flex-wrap gap-2">
                    {BOARD_COLORS.map((color) => (
                      <button
                        key={color}
                        className={`h-8 w-8 rounded-lg transition-transform ${
                          selectedColor === color ? 'scale-110 ring-2 ring-cyan-600 ring-offset-2 ring-offset-white' : ''
                        }`}
                        style={{ backgroundColor: color }}
                        onClick={() => setSelectedColor(color)}
                        aria-label={`Select board color ${color}`}
                      />
                    ))}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button onClick={handleCreateBoard} disabled={!newBoardName.trim()}>
                    Create
                  </Button>
                  <Button variant="outline" onClick={() => setIsCreating(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {isLoading ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-52 animate-pulse rounded-3xl bg-white/60" />
            ))}
          </div>
        ) : boards?.length === 0 ? (
          <div className="glass-panel animate-fade-up rounded-3xl px-6 py-14 text-center">
            <Sparkles className="mx-auto mb-3 h-8 w-8 text-cyan-600" />
            <p className="mb-5 text-slate-600">No boards yet. Create your first command center.</p>
            <Button onClick={() => setIsCreating(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Create First Board
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {boards?.map((board, index) => (
              <Link key={board.id} href={`/boards/${board.id}`} style={{ animationDelay: `${index * 80}ms` }} className="animate-fade-up">
                <Card className="group h-full overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_40px_-26px_rgba(15,23,42,0.65)]">
                  <div className="relative h-36 overflow-hidden" style={{ backgroundColor: board.color || '#06b6d4' }}>
                    <div className="absolute -right-10 -top-8 h-28 w-28 rounded-full border border-white/40 bg-white/20" />
                    <div className="absolute -bottom-6 left-8 h-20 w-20 rounded-full border border-white/30 bg-white/15" />
                  </div>
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-xl font-bold text-slate-900">{board.name}</h3>
                        <p className="mt-1 text-sm text-slate-500">
                          {board.columns.reduce((acc: number, col: { tasks: { length: number } }) => acc + col.tasks.length, 0)} tasks
                        </p>
                      </div>
                      <button
                        className="rounded-lg p-2 text-slate-500 opacity-0 transition group-hover:opacity-100 hover:bg-slate-100 hover:text-rose-600"
                        onClick={(e) => handleDeleteBoard(e, board.id)}
                        aria-label={`Delete ${board.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
