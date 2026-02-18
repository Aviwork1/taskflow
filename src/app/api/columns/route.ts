/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { canAccessBoard, canAccessColumn } from '@/lib/permissions'

export async function POST(request: Request) {
  const session = await auth()
  
  const userId = (session?.user as any)?.id
  if (!userId) {
    return new NextResponse('Unauthorized', { status: 401 })
  }

  const body = await request.json()
  const { name, boardId, order } = body

  const canWriteBoard = await canAccessBoard(userId, boardId, 'write')
  if (!canWriteBoard) {
    return new NextResponse('Forbidden', { status: 403 })
  }

  const column = await prisma.column.create({
    data: {
      name,
      order,
      boardId
    }
  })

  return NextResponse.json(column)
}

export async function PATCH(request: Request) {
  const session = await auth()
  
  const userId = (session?.user as any)?.id
  if (!userId) {
    return new NextResponse('Unauthorized', { status: 401 })
  }

  const body = await request.json()
  const { id, name, order } = body

  if (!id) {
    return new NextResponse('Column ID required', { status: 400 })
  }

  const canWriteColumn = await canAccessColumn(userId, id, 'write')
  if (!canWriteColumn) {
    return new NextResponse('Forbidden', { status: 403 })
  }

  const column = await prisma.column.update({
    where: { id },
    data: {
      ...(name && { name }),
      ...(order !== undefined && { order })
    }
  })

  return NextResponse.json(column)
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
    return new NextResponse('Column ID required', { status: 400 })
  }

  const canWriteColumn = await canAccessColumn(userId, id, 'write')
  if (!canWriteColumn) {
    return new NextResponse('Forbidden', { status: 403 })
  }

  await prisma.column.delete({
    where: { id }
  })

  return NextResponse.json({ success: true })
}
