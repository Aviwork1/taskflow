/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { canAccessColumn, canAccessTask } from '@/lib/permissions'

export async function POST(request: Request) {
  const session = await auth()
  
  const userId = (session?.user as any)?.id
  if (!userId) {
    return new NextResponse('Unauthorized', { status: 401 })
  }

  const body = await request.json()
  const { title, description, columnId, order } = body

  const canWriteColumn = await canAccessColumn(userId, columnId, 'write')
  if (!canWriteColumn) {
    return new NextResponse('Forbidden', { status: 403 })
  }

  const task = await prisma.task.create({
    data: {
      title,
      description,
      columnId,
      order,
      userId
    },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          image: true
        }
      }
    }
  })

  return NextResponse.json(task)
}

export async function PATCH(request: Request) {
  const session = await auth()
  
  const userId = (session?.user as any)?.id
  if (!userId) {
    return new NextResponse('Unauthorized', { status: 401 })
  }

  const body = await request.json()
  const { id, title, description, columnId, order } = body

  if (!id) {
    return new NextResponse('Task ID required', { status: 400 })
  }

  const canWriteTask = await canAccessTask(userId, id, 'write')
  if (!canWriteTask) {
    return new NextResponse('Forbidden', { status: 403 })
  }

  if (columnId) {
    const canWriteTargetColumn = await canAccessColumn(userId, columnId, 'write')
    if (!canWriteTargetColumn) {
      return new NextResponse('Forbidden', { status: 403 })
    }
  }

  const task = await prisma.task.update({
    where: { id },
    data: {
      ...(title && { title }),
      ...(description !== undefined && { description }),
      ...(columnId && { columnId }),
      ...(order !== undefined && { order })
    },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          image: true
        }
      }
    }
  })

  return NextResponse.json(task)
}

export async function DELETE(request: Request) {
  const session = await auth()
  
  const userId = (session?.user as any)?.id
  if (!userId) {
    return new NextResponse('Unauthorized', { status: 401 })
  }

  const { searchParams } = new URL(request.url)
  const id = searchParams.get('id')

  if (!id) {
    return new NextResponse('Task ID required', { status: 400 })
  }

  const canWriteTask = await canAccessTask(userId, id, 'write')
  if (!canWriteTask) {
    return new NextResponse('Forbidden', { status: 403 })
  }

  await prisma.task.delete({
    where: { id }
  })

  return NextResponse.json({ success: true })
}
