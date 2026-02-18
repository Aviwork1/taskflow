/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const session = await auth()
  const userId = (session?.user as any)?.id

  if (!userId) {
    return new NextResponse('Unauthorized', { status: 401 })
  }

  const workspaces = await prisma.workspace.findMany({
    where: {
      OR: [
        { ownerId: userId },
        {
          members: {
            some: { userId }
          }
        }
      ]
    },
    include: {
      members: {
        where: { userId },
        select: { role: true }
      },
      _count: {
        select: {
          boards: true,
          members: true
        }
      }
    },
    orderBy: {
      createdAt: 'desc'
    }
  })

  return NextResponse.json(workspaces)
}

export async function POST(request: Request) {
  const session = await auth()
  const userId = (session?.user as any)?.id

  if (!userId) {
    return new NextResponse('Unauthorized', { status: 401 })
  }

  const body = await request.json()
  const name = body?.name?.trim()

  if (!name) {
    return new NextResponse('Workspace name is required', { status: 400 })
  }

  const workspace = await prisma.workspace.create({
    data: {
      name,
      ownerId: userId,
      members: {
        create: {
          userId,
          role: 'OWNER'
        }
      }
    },
    include: {
      members: {
        where: { userId },
        select: { role: true }
      }
    }
  })

  return NextResponse.json(workspace)
}
