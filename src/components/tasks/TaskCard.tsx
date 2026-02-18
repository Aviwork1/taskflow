'use client'

import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { TaskWithUser } from '@/types'
import { Pencil, Trash2 } from 'lucide-react'
import Image from 'next/image'

interface TaskCardProps {
  task: TaskWithUser
  onEdit?: (task: TaskWithUser) => void
  onDelete?: (taskId: string) => void
}

export function TaskCard({ task, onEdit, onDelete }: TaskCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id: task.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`rounded-xl border border-white/70 bg-white/85 p-3.5 shadow-sm transition hover:shadow-md cursor-grab active:cursor-grabbing ${
        isDragging ? 'scale-[1.02] opacity-60' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <h4 className="text-sm font-semibold text-slate-800">
          {task.title}
        </h4>
        <div className="flex gap-1">
          {onEdit && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                onEdit(task)
              }}
              className="rounded p-1.5 hover:bg-slate-100"
            >
              <Pencil className="h-3.5 w-3.5 text-slate-500" />
            </button>
          )}
          {onDelete && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                onDelete(task.id)
              }}
              className="rounded p-1.5 hover:bg-rose-50"
            >
              <Trash2 className="h-3.5 w-3.5 text-slate-500 hover:text-rose-600" />
            </button>
          )}
        </div>
      </div>

      {task.description && (
        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-500">
          {task.description}
        </p>
      )}

      <div className="mt-3 flex items-center gap-2">
        {task.user?.image ? (
          <Image
            src={task.user.image}
            alt={task.user.name || 'User'}
            width={24}
            height={24}
            className="h-6 w-6 rounded-full border border-white"
          />
        ) : (
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-200">
            <span className="text-xs font-semibold text-slate-600">
              {task.user?.name?.charAt(0) || 'U'}
            </span>
          </div>
        )}
        <p className="truncate text-xs text-slate-500">{task.user?.name || 'Unassigned'}</p>
      </div>
    </div>
  )
}
