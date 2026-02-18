/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { canAccessWorkspace, getOrCreatePersonalWorkspace } from '@/lib/permissions'

export async function GET() {
  const session = await auth()
  
  const userId = (session?.user as any)?.id
  if (!userId) {
    return new NextResponse('Unauthorized', { status: 401 })
  }

  const boards = await prisma.board.findMany({
    where: {
      OR: [
        { userId },
        {
          workspace: {
            members: {
              some: { userId }
            }
          }
        }
      ]
    },
    include: {
      columns: {
        include: {
          tasks: {
            include: {
              user: {
                select: {
                  id: true,
                  name: true,
                  image: true
                }
              }
            },
            orderBy: {
              order: 'asc'
            }
          }
        },
        orderBy: {
          order: 'asc'
        }
      }
    },
    orderBy: {
      createdAt: 'desc'
    }
  })

  return NextResponse.json(boards)
}

export async function POST(request: Request) {
  const session = await auth()
  
  const userId = (session?.user as any)?.id
  if (!userId) {
    return new NextResponse('Unauthorized', { status: 401 })
  }

  const body = await request.json()
  const { name, color, workspaceId } = body

  let targetWorkspaceId: string
  if (workspaceId) {
    const canManageWorkspace = await canAccessWorkspace(userId, workspaceId, 'manage')
    if (!canManageWorkspace) {
      return new NextResponse('Forbidden', { status: 403 })
    }
    targetWorkspaceId = workspaceId
  } else {
    const personalWorkspace = await getOrCreatePersonalWorkspace(
      userId,
      session?.user?.name
    )
    targetWorkspaceId = personalWorkspace.id
  }

  const board = await prisma.board.create({
    data: {
      name,
      color,
      userId,
      workspaceId: targetWorkspaceId,
      columns: {
        create: [
          { name: 'To Do', order: 0 },
          { name: 'In Progress', order: 1 },
          { name: 'Done', order: 2 }
        ]
      }
    },
    include: {
      columns: {
        include: {
          tasks: true
        }
      }
    }
  })

  return NextResponse.json(board)
}
