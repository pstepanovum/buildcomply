// ==============================================================
// FILE: Updated (landing)/(main)/(auth)/login/page.tsx
// ==============================================================

'use client'

import { Suspense, useState } from 'react'
import type { FC } from 'react'

import Image from 'next/image'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'

import { FirebaseError } from 'firebase/app'
import { signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth'
import { FcGoogle } from 'react-icons/fc'

import CreamContainer from '@/app/(landing)/components/layout/cream-container'
import { Button } from '@/app/(landing)/components/ui/button'
import { Card, CardContent, CardHeader } from '@/app/(landing)/components/ui/card'
import { Checkbox } from '@/app/(landing)/components/ui/checkbox'
import { Input } from '@/app/(landing)/components/ui/input'
import { auth, googleProvider } from '@/lib/firebase'

const LoginForm: FC = (): React.ReactElement => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()
  const searchParams = useSearchParams()
  const redirectTo = searchParams.get('redirect') || '/dashboard'

  const validateUserAndRedirect = async (uid: string): Promise<void> => {
    try {
      // Call API to validate user securely on server-side
      const response = await fetch('/api/validate-user', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ uid }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Validation failed')
      }

      if (!data.exists) {
        await auth.signOut()
        setError('Account not found. Please sign up first.')
        return
      }

      if (!data.isVerified) {
        // Set auth cookie for verified session through middleware
        const maxAge = formData.rememberMe ? 86400 * 30 : 86400
        document.cookie = `auth-token=${uid}; path=/; max-age=${maxAge}`

        // Redirect to verification page
        router.push('/verify-access')
        return
      }

      // User is verified, set cookie and redirect
      const maxAge = formData.rememberMe ? 86400 * 30 : 86400
      document.cookie = `auth-token=${uid}; path=/; max-age=${maxAge}`
      router.push(redirectTo)
    } catch (err) {
      console.error('User validation error:', err)
      await auth.signOut()
      setError('Account validation failed. Please try again.')
    }
  }

  const handleEmailLogin = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const userCredential = await signInWithEmailAndPassword(auth, formData.email, formData.password)
      await validateUserAndRedirect(userCredential.user.uid)
    } catch (err) {
      const error = err as FirebaseError
      if (
        error.code === 'auth/user-not-found' ||
        error.code === 'auth/wrong-password' ||
        error.code === 'auth/invalid-credential'
      ) {
        setError('Invalid email or password')
      } else if (error.code === 'auth/too-many-requests') {
        setError('Too many failed attempts. Please try again later.')
      } else {
        setError('An error occurred. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleLogin = async (): Promise<void> => {
    setLoading(true)
    setError('')

    try {
      const result = await signInWithPopup(auth, googleProvider)
      await validateUserAndRedirect(result.user.uid)
    } catch (err) {
      const error = err as FirebaseError
      if (error.code === 'auth/popup-closed-by-user') {
        setError('Sign-in was cancelled')
      } else if (error.code === 'auth/popup-blocked') {
        setError('Pop-up was blocked. Please enable pop-ups and try again.')
      } else if (error.code === 'auth/account-exists-with-different-credential') {
        setError('An account already exists with this email using a different sign-in method.')
      } else {
        setError('Google sign-in failed. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleCheckboxChange = (checked: boolean): void => {
    setFormData((prev) => ({
      ...prev,
      rememberMe: checked,
    }))
  }

  return (
    <CreamContainer>
      <section className="py-28 lg:pt-44 lg:pb-32">
        <div className="container">
          <div className="flex flex-col gap-4">
            <Card className="mx-auto w-full max-w-sm">
              <CardHeader className="flex flex-col items-center space-y-0">
                <div className="mb-7 flex items-center justify-center">
                  <Image src="/icon.svg" alt="BuildComply icon" width={48} height={48} className="dark:invert" />
                </div>
                <p className="mb-2 text-2xl font-bold">Welcome back</p>
                <p className="text-muted-foreground">Please enter your details.</p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleEmailLogin} className="grid gap-4">
                  <Input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    disabled={loading}
                  />
                  <div>
                    <Input
                      type="password"
                      name="password"
                      placeholder="Enter your password"
                      value={formData.password}
                      onChange={handleInputChange}
                      required
                      disabled={loading}
                    />
                  </div>
                  <div className="flex justify-between">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="remember"
                        className="border-muted-foreground"
                        checked={formData.rememberMe}
                        onCheckedChange={handleCheckboxChange}
                        disabled={loading}
                      />
                      <label
                        htmlFor="remember"
                        className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                        Remember me
                      </label>
                    </div>
                    <a href="#" className="text-primary text-sm font-medium">
                      Forgot password
                    </a>
                  </div>

                  {error && <p className="text-sm text-red-500">{error}</p>}

                  <Button type="submit" className="mt-2 w-full" disabled={loading}>
                    {loading ? 'Signing in...' : 'Sign in'}
                  </Button>
                </form>

                <Button variant="outline" className="mt-4 w-full" onClick={handleGoogleLogin} disabled={loading}>
                  <FcGoogle className="mr-2 size-5" />
                  Sign in with Google
                </Button>

                <div className="text-muted-foreground mx-auto mt-8 flex justify-center gap-1 text-sm">
                  <p>Don&apos;t have an account?</p>
                  <Link href="/signup" className="text-primary font-medium">
                    Sign up
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </CreamContainer>
  )
}

const Login: FC = (): React.ReactElement => {
  return (
    <Suspense
      fallback={
        <CreamContainer>
          <section className="py-28 lg:pt-44 lg:pb-32">
            <div className="container">
              <div className="flex flex-col gap-4">
                <Card className="mx-auto w-full max-w-sm">
                  <CardContent className="flex items-center justify-center py-16">
                    <div className="flex flex-col items-center space-y-4">
                      <div className="border-primary h-8 w-8 animate-spin rounded-full border-2 border-t-transparent"></div>
                      <p className="text-muted-foreground">Loading...</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>
        </CreamContainer>
      }>
      <LoginForm />
    </Suspense>
  )
}

export default Login
