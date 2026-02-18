'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Trello, LayoutDashboard, LogOut } from 'lucide-react'
import { signOut, useSession } from 'next-auth/react'
import { Button } from '../ui/button'

const navItems = [
  {
    title: 'Boards',
    href: '/boards',
    icon: LayoutDashboard
  }
]

export function Sidebar() {
  const pathname = usePathname()
  const { data: session } = useSession()

  return (
    <aside className="glass-panel z-20 flex h-screen w-[86px] flex-col border-r border-white/70 px-3 py-4 md:w-72 md:px-4">
      <Link href="/" className="mb-5 flex items-center gap-3 rounded-2xl px-2 py-2">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-600 to-teal-500 text-white shadow-lg">
          <Trello className="h-6 w-6" />
        </div>
        <span className="hidden text-xl font-black tracking-tight text-slate-900 md:inline">
          TaskFlow
        </span>
      </Link>

      <nav className="flex-1">
        <ul className="space-y-2">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  'group flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition-all',
                  pathname === item.href
                    ? 'bg-gradient-to-r from-cyan-600 to-teal-500 text-white shadow-lg'
                    : 'text-slate-600 hover:bg-white/80 hover:text-cyan-700'
                )}
              >
                <item.icon className="h-5 w-5 shrink-0" />
                <span className="hidden md:inline">{item.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-3">
        {session?.user && (
          <div className="mb-3 rounded-2xl border border-white/80 bg-white/70 p-2.5">
            <div className="flex items-center gap-2.5">
              {session.user.image ? (
                <Image
                  src={session.user.image}
                  alt={session.user.name || 'User'}
                  width={40}
                  height={40}
                  className="h-10 w-10 rounded-full border border-white/60"
                />
              ) : (
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-200">
                  <span className="text-sm font-semibold text-slate-700">
                    {session.user.name?.charAt(0) || 'U'}
                  </span>
                </div>
              )}
              <div className="hidden min-w-0 md:block">
                <p className="truncate text-sm font-semibold text-slate-800">{session.user.name}</p>
                <p className="truncate text-xs text-slate-500">{session.user.email}</p>
              </div>
            </div>
          </div>
        )}

        <Button
          variant="ghost"
          className="w-full justify-center px-3 text-slate-600 hover:bg-white/80 hover:text-rose-600 md:justify-start"
          onClick={() => signOut()}
        >
          <LogOut className="mr-0 h-4 w-4 md:mr-2" />
          <span className="hidden md:inline">Sign Out</span>
        </Button>
      </div>
    </aside>
  )
}
