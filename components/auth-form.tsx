'use client'

import { useState, type FormEvent } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { signIn, signUp } from '@/lib/auth-client'

type Mode = 'sign-in' | 'sign-up'

function authErrorMessage(status: number, isSignUp: boolean) {
  if (status === 429) return 'Too many attempts. Wait a minute and try again.'
  if (status === 0) return "Couldn't reach the server. Check your connection and try again."
  if (status === 403) return 'This page was blocked by a security check. Reload and try again.'
  if (status >= 500) return 'Something went wrong on our end. Try again in a moment.'
  return isSignUp
    ? "Couldn't create your account. Check your details or sign in instead."
    : 'Incorrect email or password.'
}

const inputClass =
  'pixel-inset bg-parchment px-3 py-2 leading-relaxed placeholder:text-muted-foreground/70 focus:outline-none focus-visible:ring-4 focus-visible:ring-ring'

export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)
  const isSignUp = mode === 'sign-up'

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (pending) return
    const form = new FormData(e.currentTarget)
    const email = String(form.get('email') ?? '').trim()
    const password = String(form.get('password') ?? '')
    const name = String(form.get('name') ?? '').trim()

    setPending(true)
    setError(null)
    let status: number | null = null
    try {
      const { error } = isSignUp
        ? await signUp.email({ email, password, name })
        : await signIn.email({ email, password })
      if (error) {
        status = error.status ?? 500
        console.error('Auth request failed', error.status, error.code)
      }
    } catch (err) {
      status = 0
      console.error('Auth request could not reach the server', err)
    } finally {
      setPending(false)
    }

    if (status !== null) {
      setError(authErrorMessage(status, isSignUp))
      return
    }
    router.push('/')
    router.refresh()
  }

  return (
    <main className="wood-grain grid min-h-dvh place-items-center px-4 py-10">
      <div className="pixel-frame flex w-full max-w-sm flex-col gap-5 bg-card p-6">
        <div className="flex flex-col gap-1">
          <p className="font-pixel text-sm uppercase tracking-widest text-muted-foreground">
            Pelican Planner
          </p>
          <h1 className="font-pixel text-3xl leading-none text-balance">
            {isSignUp ? 'Start your farm journal' : 'Welcome back, farmer'}
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {isSignUp && (
            <div className="flex flex-col gap-1.5">
              <label htmlFor="name" className="font-pixel text-lg">
                Name
              </label>
              <input
                id="name"
                name="name"
                required
                maxLength={60}
                autoComplete="name"
                className={inputClass}
              />
            </div>
          )}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="font-pixel text-lg">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              className={inputClass}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="password" className="font-pixel text-lg">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              minLength={8}
              autoComplete={isSignUp ? 'new-password' : 'current-password'}
              className={inputClass}
            />
          </div>

          {error && (
            <p role="alert" className="text-sm font-semibold text-destructive">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={pending}
            className="pixel-btn font-pixel bg-leaf py-2 text-lg text-parchment transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {pending ? 'Please wait...' : isSignUp ? 'Create account' : 'Sign in'}
          </button>
        </form>

        <p className="text-sm text-muted-foreground">
          {isSignUp ? 'Already have a journal? ' : 'New to the valley? '}
          <Link
            href={isSignUp ? '/sign-in' : '/sign-up'}
            className="font-semibold text-foreground underline underline-offset-4"
          >
            {isSignUp ? 'Sign in' : 'Create an account'}
          </Link>
        </p>
      </div>
    </main>
  )
}
