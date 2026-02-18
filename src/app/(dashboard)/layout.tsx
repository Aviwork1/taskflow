import { Sidebar } from '@/components/layout/Sidebar'

export default function BoardsLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="relative flex-1 overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_8%_10%,rgba(34,211,238,0.2),transparent_45%),radial-gradient(circle_at_92%_0%,rgba(45,212,191,0.17),transparent_45%)]" />
        {children}
      </main>
    </div>
  )
}
