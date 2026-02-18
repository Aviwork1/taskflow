'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragStartEvent,
  DragEndEvent,
  DragOverEvent
} from '@dnd-kit/core'
import { arrayMove, sortableKeyboardCoordinates } from '@dnd-kit/sortable'
import { ArrowLeft, Plus } from 'lucide-react'
import { useBoard } from '@/hooks/useBoards'
import { useCreateTask, useUpdateTask, useDeleteTask, useCreateColumn, useUpdateColumn, useDeleteColumn } from '@/hooks/useTasks'
import { Column } from '@/components/tasks/Column'
import { TaskCard } from '@/components/tasks/TaskCard'
import { TaskModal } from '@/components/tasks/TaskModal'
import { Button } from '@/components/ui/button'
import { ColumnWithTasks, TaskWithUser } from '@/types'

export default function BoardPage() {
  const params = useParams()
  const boardId = params.boardId as string

  const { data: board, isLoading } = useBoard(boardId)
  const createTask = useCreateTask()
  const updateTask = useUpdateTask()
  const deleteTask = useDeleteTask()
  const createColumn = useCreateColumn()
  const updateColumn = useUpdateColumn()
  const deleteColumn = useDeleteColumn()

  const [activeTask, setActiveTask] = useState<TaskWithUser | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<TaskWithUser | null>(null)
  const [activeColumnId, setActiveColumnId] = useState<string | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8
      }
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates
    })
  )

  if (!isLoading && !board) {
    return (
      <div className="flex min-h-screen items-center justify-center px-6">
        <div className="glass-panel rounded-3xl px-8 py-10 text-center">
          <h2 className="mb-2 text-2xl font-bold text-slate-900">Board not found</h2>
          <Link href="/boards">
            <Button>Go back to boards</Button>
          </Link>
        </div>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-cyan-100 border-t-cyan-600" />
      </div>
    )
  }

  const findColumn = (taskId: string): ColumnWithTasks | undefined => {
    return board?.columns.find((col: ColumnWithTasks) => col.tasks.some((t: TaskWithUser) => t.id === taskId))
  }

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event
    const task = board?.columns
      .flatMap((col: ColumnWithTasks) => col.tasks)
      .find((t: TaskWithUser) => t.id === active.id)
    if (task) {
      setActiveTask(task as TaskWithUser)
    }
  }

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event
    if (!over || !board) return

    const activeId = active.id as string
    const overId = over.id as string

    const activeColumn = findColumn(activeId)
    const overColumn = findColumn(overId)

    if (!activeColumn || !overColumn || activeColumn.id === overColumn.id) return
  }

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event
    setActiveTask(null)

    if (!over || !board) return

    const activeId = active.id as string
    const overId = over.id as string

    const activeColumn = findColumn(activeId)
    const overColumn = findColumn(overId)

    if (!activeColumn || !overColumn) return

    if (activeColumn.id === overColumn.id) {
      const items = activeColumn.tasks
      const activeIndex = items.findIndex((t: TaskWithUser) => t.id === activeId)
      const overIndex = items.findIndex((t: TaskWithUser) => t.id === overId)

      if (activeIndex !== overIndex) {
        const newTasks = arrayMove(items, activeIndex, overIndex)
        await Promise.all(
          newTasks.map((task: TaskWithUser, index: number) =>
            updateTask.mutateAsync({ id: task.id, order: index })
          )
        )
      }
    } else {
      const overIndex = overColumn.tasks.findIndex((t: TaskWithUser) => t.id === overId)
      const newIndex = overIndex >= 0 ? overIndex : overColumn.tasks.length

      await updateTask.mutateAsync({
        id: activeId,
        columnId: overColumn.id,
        order: newIndex
      })
    }
  }

  const handleAddTask = (columnId: string) => {
    setActiveColumnId(columnId)
    setEditingTask(null)
    setIsModalOpen(true)
  }

  const handleEditTask = (task: TaskWithUser) => {
    setEditingTask(task)
    setActiveColumnId(task.columnId)
    setIsModalOpen(true)
  }

  const handleSaveTask = async (data: { title: string; description?: string }) => {
    if (editingTask) {
      await updateTask.mutateAsync({
        id: editingTask.id,
        ...data
      })
    } else if (activeColumnId && board) {
      const column = board.columns.find((c: ColumnWithTasks) => c.id === activeColumnId)
      await createTask.mutateAsync({
        ...data,
        columnId: activeColumnId,
        order: column?.tasks.length || 0
      })
    }
    setIsModalOpen(false)
    setEditingTask(null)
    setActiveColumnId(null)
  }

  const handleDeleteTask = async (taskId: string) => {
    if (confirm('Are you sure you want to delete this task?')) {
      await deleteTask.mutateAsync(taskId)
    }
  }

  const handleAddColumn = async () => {
    if (!board) return
    await createColumn.mutateAsync({
      name: 'New Column',
      boardId: board.id,
      order: board.columns.length
    })
  }

  const handleEditColumn = async (column: ColumnWithTasks) => {
    await updateColumn.mutateAsync({
      id: column.id,
      name: column.name
    })
  }

  const handleDeleteColumn = async (columnId: string) => {
    if (confirm('Are you sure you want to delete this column and all its tasks?')) {
      await deleteColumn.mutateAsync(columnId)
    }
  }

  const taskCount = board?.columns.reduce((acc: number, col: ColumnWithTasks) => acc + col.tasks.length, 0) || 0

  return (
    <div className="flex h-screen flex-col">
      <header className="relative border-b border-white/80 bg-white/65 px-4 py-4 backdrop-blur-sm md:px-6">
        <div className="flex flex-wrap items-center gap-3">
          <Link href="/boards">
            <Button variant="ghost" size="icon" className="rounded-xl">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-black tracking-tight text-slate-900">
              {board?.name}
            </h1>
            <p className="text-sm text-slate-500">
              {taskCount} tasks in flight
            </p>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-x-auto overflow-y-hidden px-4 py-5 md:px-6">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
        >
          <div className="flex h-full gap-4">
            {board?.columns.map((column: ColumnWithTasks) => (
              <Column
                key={column.id}
                column={column}
                onAddTask={handleAddTask}
                onEditTask={handleEditTask}
                onDeleteTask={handleDeleteTask}
                onEditColumn={handleEditColumn}
                onDeleteColumn={handleDeleteColumn}
              />
            ))}
            <Button
              variant="outline"
              className="h-12 min-w-[210px] rounded-xl border-dashed border-cyan-200 bg-white/75"
              onClick={handleAddColumn}
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Column
            </Button>
          </div>
          <DragOverlay>
            {activeTask && (
              <TaskCard task={activeTask} />
            )}
          </DragOverlay>
        </DndContext>
      </div>

      <TaskModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setEditingTask(null)
          setActiveColumnId(null)
        }}
        onSave={handleSaveTask}
        task={editingTask}
        isLoading={createTask.isPending || updateTask.isPending}
      />
    </div>
  )
}
