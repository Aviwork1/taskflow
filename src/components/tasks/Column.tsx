'use client'

import { useState } from 'react'
import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { Plus, MoreHorizontal, Pencil, Trash2 } from 'lucide-react'
import { ColumnWithTasks, TaskWithUser } from '@/types'
import { TaskCard } from './TaskCard'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

interface ColumnProps {
  column: ColumnWithTasks
  onAddTask: (columnId: string) => void
  onEditTask: (task: TaskWithUser) => void
  onDeleteTask: (taskId: string) => void
  onEditColumn?: (column: ColumnWithTasks) => void
  onDeleteColumn?: (columnId: string) => void
}

export function Column({
  column,
  onAddTask,
  onEditTask,
  onDeleteTask,
  onEditColumn,
  onDeleteColumn
}: ColumnProps) {
  const [isEditingName, setIsEditingName] = useState(false)
  const [columnName, setColumnName] = useState(column.name)
  const [showActions, setShowActions] = useState(false)

  const { setNodeRef } = useDroppable({
    id: column.id
  })

  return (
    <div className="glass-panel flex w-[330px] shrink-0 flex-col rounded-2xl p-4">
      <div className="mb-4 flex items-center justify-between">
        {isEditingName ? (
          <Input
            value={columnName}
            onChange={(e) => setColumnName(e.target.value)}
            onBlur={() => {
              setIsEditingName(false)
              onEditColumn?.({ ...column, name: columnName })
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                setIsEditingName(false)
                onEditColumn?.({ ...column, name: columnName })
              }
            }}
            className="h-9 bg-white/80"
            autoFocus
          />
        ) : (
          <h3
            className="cursor-pointer text-base font-bold text-slate-800"
            onClick={() => setIsEditingName(true)}
          >
            {column.name}
          </h3>
        )}

        <div className="flex items-center gap-2">
          <span className="rounded-full bg-cyan-100 px-2 py-1 text-xs font-semibold text-cyan-800">
            {column.tasks.length}
          </span>

          <div className="relative">
            <button
              onClick={() => setShowActions(!showActions)}
              className="rounded-md p-1.5 text-slate-500 transition hover:bg-white hover:text-slate-700"
            >
              <MoreHorizontal className="h-4 w-4" />
            </button>
            {showActions && (
              <div className="absolute right-0 top-9 z-10 min-w-[120px] rounded-lg border border-slate-100 bg-white py-1 shadow-lg">
                {onEditColumn && (
                  <button
                    onClick={() => {
                      setIsEditingName(true)
                      setShowActions(false)
                    }}
                    className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm hover:bg-slate-50"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    Rename
                  </button>
                )}
                {onDeleteColumn && (
                  <button
                    onClick={() => {
                      onDeleteColumn(column.id)
                      setShowActions(false)
                    }}
                    className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <div ref={setNodeRef} className="min-h-[100px] space-y-3">
        <SortableContext
          items={column.tasks.map((t: TaskWithUser) => t.id)}
          strategy={verticalListSortingStrategy}
        >
          {column.tasks.map((task: TaskWithUser) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={onEditTask}
              onDelete={onDeleteTask}
            />
          ))}
        </SortableContext>
      </div>

      <Button
        variant="ghost"
        className="mt-3 w-full justify-start rounded-xl text-slate-600 hover:bg-cyan-50 hover:text-cyan-700"
        onClick={() => onAddTask(column.id)}
      >
        <Plus className="mr-2 h-4 w-4" />
        Add Task
      </Button>
    </div>
  )
}
