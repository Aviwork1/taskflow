/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { canAccessBoard } from '@/lib/permissions'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ boardId: string }> }
) {
  const session = await auth()
  const { boardId } = await params
  
  const userId = (session?.user as any)?.id
  if (!userId) {
    return new NextResponse('Unauthorized', { status: 401 })
  }

  const canReadBoard = await canAccessBoard(userId, boardId, 'read')
  if (!canReadBoard) {
    return new NextResponse('Not Found', { status: 404 })
  }

  const board = await prisma.board.findUnique({
    where: {
      id: boardId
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
    }
  })

  if (!board) {
    return new NextResponse('Not Found', { status: 404 })
  }

  return NextResponse.json(board)
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ boardId: string }> }
) {
  const session = await auth()
  const { boardId } = await params
  
  const userId = (session?.user as any)?.id
  if (!userId) {
    return new NextResponse('Unauthorized', { status: 401 })
  }

  const body = await request.json()
  const { name, color } = body

  const canManageBoard = await canAccessBoard(userId, boardId, 'manage')
  if (!canManageBoard) {
    return new NextResponse('Forbidden', { status: 403 })
  }

  await prisma.board.update({
    where: { id: boardId },
    data: {
      ...(name && { name }),
      ...(color && { color })
    }
  })

  return NextResponse.json({ success: true })
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ boardId: string }> }
) {
  const session = await auth()
  const { boardId } = await params
  
  const userId = (session?.user as any)?.id
  if (!userId) {
    return new NextResponse('Unauthorized', { status: 401 })
  }

  const canManageBoard = await canAccessBoard(userId, boardId, 'manage')
  if (!canManageBoard) {
    return new NextResponse('Forbidden', { status: 403 })
  }

  await prisma.board.delete({
    where: { id: boardId }
  })

  return NextResponse.json({ success: true })
}
