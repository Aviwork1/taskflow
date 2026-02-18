/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { canAccessWorkspace } from '@/lib/permissions'

const allowedRoles = new Set(['OWNER', 'ADMIN', 'MEMBER', 'VIEWER'])

export async function POST(
  request: Request,
  { params }: { params: Promise<{ workspaceId: string }> }
) {
  const session = await auth()
  const userId = (session?.user as any)?.id
  const { workspaceId } = await params

  if (!userId) {
    return new NextResponse('Unauthorized', { status: 401 })
  }

  const canManageWorkspace = await canAccessWorkspace(userId, workspaceId, 'manage')
  if (!canManageWorkspace) {
    return new NextResponse('Forbidden', { status: 403 })
  }

  const body = await request.json()
  const email = body?.email?.trim()?.toLowerCase()
  const role = body?.role || 'MEMBER'

  if (!email) {
    return new NextResponse('User email is required', { status: 400 })
  }

  if (!allowedRoles.has(role)) {
    return new NextResponse('Invalid role', { status: 400 })
  }

  const user = await prisma.user.findUnique({
    where: { email },
    select: { id: true }
  })

  if (!user) {
    return new NextResponse('User not found', { status: 404 })
  }

  const membership = await prisma.workspaceMember.upsert({
    where: {
      workspaceId_userId: {
        workspaceId,
        userId: user.id
      }
    },
    create: {
      workspaceId,
      userId: user.id,
      role
    },
    update: { role }
  })

  return NextResponse.json(membership)
}
