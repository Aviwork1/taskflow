import Link from 'next/link'
import { ArrowRight, Sparkles, Trello } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden px-6 py-10 md:px-10">
      <div className="pointer-events-none absolute -left-12 top-24 h-44 w-44 rounded-[32%] border border-white/70 bg-gradient-to-br from-cyan-200/80 to-teal-200/40 shadow-xl blur-[1px] animate-float" />
      <div className="pointer-events-none absolute bottom-12 right-16 h-32 w-32 rounded-full border border-white/70 bg-gradient-to-tr from-sky-300/60 to-cyan-200/40 shadow-xl animate-float [animation-delay:1.1s]" />
      <div className="pointer-events-none absolute right-[22%] top-[14%] h-72 w-72 rounded-full border border-cyan-100/80 bg-white/40 animate-spin-slow" />

      <div className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-6xl items-center gap-10 md:grid-cols-2">
        <section className="space-y-7 animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-200/80 bg-white/80 px-4 py-2 text-sm font-semibold text-cyan-800 shadow-sm">
            <Sparkles className="h-4 w-4" />
            Productive teams, styled for momentum
          </span>

          <div className="space-y-4">
            <h1 className="text-balance text-5xl font-black leading-tight text-slate-900 md:text-6xl">
              TaskFlow
              <span className="block bg-gradient-to-r from-cyan-700 via-teal-600 to-emerald-600 bg-clip-text text-transparent">
                with spatial clarity
              </span>
            </h1>
            <p className="max-w-xl text-balance text-lg text-slate-600 md:text-xl">
              Plan projects in a board experience with tactile cards, clean hierarchy,
              and an interface that feels more like a control room than a checklist.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link href="/boards">
              <Button size="lg" className="gap-2 text-base">
                Open Workspace
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" className="text-base">
                Sign In
              </Button>
            </Link>
          </div>

          <p className="text-sm font-medium text-slate-500">
            Built with Next.js, Prisma, and PostgreSQL
          </p>
        </section>

        <section className="relative h-[430px] animate-fade-up [animation-delay:120ms]">
          <div className="radial-grid absolute inset-0 rounded-[2rem] border border-white/70 shadow-[0_30px_70px_-38px_rgba(15,23,42,0.65)]" />
          <div className="glass-panel absolute left-9 top-9 h-52 w-72 rounded-3xl p-5">
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-xl bg-cyan-600 p-2 text-white">
                <Trello className="h-5 w-5" />
              </div>
              <p className="font-semibold text-slate-800">Launch Sprint</p>
            </div>
            <div className="space-y-3 text-sm">
              <div className="rounded-xl bg-white/80 p-3 shadow-sm">Design QA sweep</div>
              <div className="rounded-xl bg-white/80 p-3 shadow-sm">Auth workflow polish</div>
              <div className="rounded-xl bg-white/80 p-3 shadow-sm">Release notes draft</div>
            </div>
          </div>
          <div className="glass-panel absolute bottom-10 right-7 h-48 w-64 rounded-3xl p-5 [transform:rotate(-5deg)]">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-cyan-800">Velocity</p>
            <p className="text-4xl font-black text-slate-900">+34%</p>
            <p className="mt-1 text-sm text-slate-600">Over the last two weeks</p>
            <div className="mt-4 h-2 rounded-full bg-cyan-100">
              <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-cyan-600 to-teal-500" />
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
