import { Board, Column, Task, User, Workspace, WorkspaceMember } from '@prisma/client'

export type BoardWithColumns = Board & {
  columns: ColumnWithTasks[]
}

export type ColumnWithTasks = Column & {
  tasks: TaskWithUser[]
}

export type TaskWithUser = Task & {
  user: User
}

export type SafeUser = Pick<User, 'id' | 'name' | 'email' | 'image'>

export type WorkspaceWithRole = Workspace & {
  members: Pick<WorkspaceMember, 'role'>[]
  _count?: {
    boards: number
    members: number
  }
}
