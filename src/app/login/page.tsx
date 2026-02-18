'use client'

import { signIn } from 'next-auth/react'
import { Github, Sparkles, Trello } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function LoginPage() {
  return (
    <div className="relative min-h-screen overflow-hidden px-4 py-10 md:px-8">
      <div className="absolute left-[-6rem] top-8 h-56 w-56 rounded-full bg-cyan-200/65 blur-2xl" />
      <div className="absolute right-[-4rem] top-16 h-64 w-64 rounded-full bg-teal-200/50 blur-2xl" />

      <div className="mx-auto grid max-w-5xl items-center gap-6 md:grid-cols-2">
        <section className="relative hidden h-[470px] rounded-[2rem] border border-white/70 md:block">
          <div className="radial-grid absolute inset-0 rounded-[2rem]" />
          <div className="glass-panel absolute left-7 top-8 w-64 rounded-3xl p-4 animate-float">
            <p className="text-xs font-semibold uppercase tracking-wide text-cyan-800">Execution Pulse</p>
            <p className="mt-2 text-3xl font-black text-slate-900">11 tasks</p>
            <p className="text-sm text-slate-600">moved to done today</p>
          </div>
          <div className="glass-panel absolute bottom-7 right-7 w-60 rounded-3xl p-4 animate-float [animation-delay:1s]">
            <p className="text-sm font-semibold text-slate-800">Team board health</p>
            <div className="mt-3 h-2 rounded-full bg-cyan-100">
              <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-cyan-600 to-teal-500" />
            </div>
            <p className="mt-2 text-xs text-slate-600">Strong progress across columns</p>
          </div>
        </section>

        <Card className="glass-panel w-full max-w-md justify-self-center border-white/80">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-600 to-teal-500 text-white shadow-lg">
              <Trello className="h-8 w-8" />
            </div>
            <CardTitle className="text-3xl font-black tracking-tight text-slate-900">
              Welcome back
            </CardTitle>
            <CardDescription className="text-slate-600">
              Sign in and continue shipping with focus.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-3">
            <Button
              variant="outline"
              className="w-full justify-center border-slate-200 bg-white/90 py-6"
              onClick={() => signIn('github', { callbackUrl: '/boards' })}
            >
              <Github className="mr-2 h-5 w-5" />
              Continue with GitHub
            </Button>
            <Button
              variant="outline"
              className="w-full justify-center border-slate-200 bg-white/90 py-6"
              onClick={() => signIn('google', { callbackUrl: '/boards' })}
            >
              <svg className="mr-2 h-5 w-5" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Continue with Google
            </Button>
            <p className="pt-2 text-center text-xs text-slate-500">
              <Sparkles className="mr-1 inline h-3.5 w-3.5" />
              Secure auth powered by NextAuth
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
