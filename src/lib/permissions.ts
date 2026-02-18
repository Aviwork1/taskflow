import { prisma } from '@/lib/prisma'

type BoardPermission = 'read' | 'write' | 'manage'
type WorkspaceRole = 'OWNER' | 'ADMIN' | 'MEMBER' | 'VIEWER'

function canRoleWrite(role: WorkspaceRole) {
  return role === 'OWNER' || role === 'ADMIN' || role === 'MEMBER'
}

function canRoleManage(role: WorkspaceRole) {
  return role === 'OWNER' || role === 'ADMIN'
}

export async function canAccessBoard(
  userId: string,
  boardId: string,
  permission: BoardPermission
) {
  const board = await prisma.board.findUnique({
    where: { id: boardId },
    select: {
      userId: true,
      workspaceId: true,
      workspace: {
        select: {
          members: {
            where: { userId },
            select: { role: true },
            take: 1
          }
        }
      }
    }
  })

  if (!board) {
    return false
  }

  // Board owner keeps full access, including legacy boards without a workspace.
  if (board.userId === userId) {
    return true
  }

  const role = board.workspace?.members?.[0]?.role as WorkspaceRole | undefined
  if (!role) {
    return false
  }

  if (permission === 'read') return true
  if (permission === 'write') return canRoleWrite(role)
  return canRoleManage(role)
}

export async function canAccessColumn(
  userId: string,
  columnId: string,
  permission: BoardPermission
) {
  const column = await prisma.column.findUnique({
    where: { id: columnId },
    select: { boardId: true }
  })

  if (!column) {
    return false
  }

  return canAccessBoard(userId, column.boardId, permission)
}

export async function canAccessTask(
  userId: string,
  taskId: string,
  permission: BoardPermission
) {
  const task = await prisma.task.findUnique({
    where: { id: taskId },
    select: { column: { select: { boardId: true } } }
  })

  if (!task) {
    return false
  }

  return canAccessBoard(userId, task.column.boardId, permission)
}

export async function getOrCreatePersonalWorkspace(userId: string, displayName?: string | null) {
  const existing = await prisma.workspace.findFirst({
    where: { ownerId: userId },
    orderBy: { createdAt: 'asc' },
    select: { id: true }
  })

  if (existing) {
    return existing
  }

  const workspaceName = displayName?.trim()
    ? `${displayName.trim()}'s Workspace`
    : 'My Workspace'

  return prisma.workspace.create({
    data: {
      name: workspaceName,
      ownerId: userId,
      members: {
        create: {
          userId,
          role: 'OWNER'
        }
      }
    },
    select: { id: true }
  })
}

export async function canAccessWorkspace(
  userId: string,
  workspaceId: string,
  permission: BoardPermission
) {
  const workspace = await prisma.workspace.findUnique({
    where: { id: workspaceId },
    select: {
      ownerId: true,
      members: {
        where: { userId },
        select: { role: true },
        take: 1
      }
    }
  })

  if (!workspace) {
    return false
  }

  if (workspace.ownerId === userId) {
    return true
  }

  const role = workspace.members[0]?.role as WorkspaceRole | undefined
  if (!role) {
    return false
  }

  if (permission === 'read') return true
  if (permission === 'write') return canRoleWrite(role)
  return canRoleManage(role)
}
