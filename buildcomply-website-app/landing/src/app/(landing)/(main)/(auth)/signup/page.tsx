// ==============================================================
// FILE: (landing)/(main)/(auth)/signup/page.tsx
// ==============================================================

'use client'

import { useState, useEffect } from 'react'
import type { FC } from 'react'

import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

import { FirebaseError } from 'firebase/app'
import { createUserWithEmailAndPassword, signInWithPopup } from 'firebase/auth'
import { doc, setDoc, getDoc } from 'firebase/firestore'
import { FcGoogle } from 'react-icons/fc'

import CreamContainer from '@/app/(landing)/components/layout/cream-container'
import { Button } from '@/app/(landing)/components/ui/button'
import { Card, CardContent, CardHeader } from '@/app/(landing)/components/ui/card'
import { Input } from '@/app/(landing)/components/ui/input'
import { SubscriptionTier } from '@/contexts/AuthContext'
import { auth, db, googleProvider } from '@/lib/firebase'

const Signup: FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [hasValidCode, setHasValidCode] = useState(false)
  const router = useRouter()

  useEffect(() => {
    // Allow normal signup - no access code check here
    setHasValidCode(true)
  }, [])

  const createUserProfile = async (uid: string, name: string, email: string): Promise<void> => {
    const userProfile = {
      uid,
      name,
      email,
      subscriptionTier: 'free' as SubscriptionTier,
      createdAt: new Date().toISOString(),
      isVerified: false, // User needs to verify access code
    }

    await setDoc(doc(db, 'users', uid), userProfile)
  }

  const handleEmailSignup = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault()
    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters long')
      return
    }

    setLoading(true)
    setError('')

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password)

      await createUserProfile(userCredential.user.uid, formData.name, formData.email)

      // Set auth cookie for middleware
      document.cookie = `auth-token=${userCredential.user.uid}; path=/; max-age=86400`

      // Redirect to verify access instead of dashboard
      router.push('/verify-access')
    } catch (err) {
      const error = err as FirebaseError
      if (error.code === 'auth/email-already-in-use') {
        setError('An account with this email already exists. Please sign in instead.')
      } else if (error.code === 'auth/weak-password') {
        setError('Password is too weak. Please choose a stronger password.')
      } else if (error.code === 'auth/invalid-email') {
        setError('Please enter a valid email address.')
      } else {
        setError(error.message || 'An error occurred during signup')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleSignup = async (): Promise<void> => {
    setLoading(true)
    setError('')

    try {
      const result = await signInWithPopup(auth, googleProvider)

      // Check if user already exists in Firestore
      const userDoc = await getDoc(doc(db, 'users', result.user.uid))
      if (userDoc.exists()) {
        // User already has an account - DELETE the duplicate auth user and show error
        await result.user.delete()
        setError('An account with this Google account already exists. Please sign in instead.')
        return
      }

      // Create new user profile
      await createUserProfile(result.user.uid, result.user.displayName || 'User', result.user.email || '')

      // Set auth cookie for middleware
      document.cookie = `auth-token=${result.user.uid}; path=/; max-age=86400`

      // Redirect to verify access instead of dashboard
      router.push('/verify-access')
    } catch (err) {
      const error = err as FirebaseError
      if (error.code === 'auth/popup-closed-by-user') {
        setError('Sign-up was cancelled')
      } else if (error.code === 'auth/popup-blocked') {
        setError('Pop-up was blocked. Please enable pop-ups and try again.')
      } else if (error.code === 'auth/account-exists-with-different-credential') {
        setError('An account already exists with this email using a different sign-in method.')
      } else {
        setError(error.message || 'An error occurred during Google signup')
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

  // Show loading while checking access code
  if (!hasValidCode) {
    return (
      <CreamContainer>
        <section className="py-28 lg:pt-44 lg:pb-32">
          <div className="container">
            <div className="flex flex-col gap-4">
              <Card className="mx-auto w-full max-w-sm">
                <CardContent className="flex items-center justify-center py-16">
                  <div className="flex flex-col items-center space-y-4">
                    <div className="border-primary h-8 w-8 animate-spin rounded-full border-2 border-t-transparent"></div>
                    <p className="text-muted-foreground">Verifying access...</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </CreamContainer>
    )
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
                <p className="mb-2 text-2xl font-bold">Create your account</p>
                <p className="text-muted-foreground">Complete your registration to get started.</p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleEmailSignup} className="grid gap-4">
                  <Input
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    disabled={loading}
                  />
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
                    <p className="text-muted-foreground mt-1 text-sm">Must be at least 8 characters.</p>
                  </div>

                  {error && (
                    <div className="text-sm text-red-500">
                      {error}
                      {error.includes('already exists') && (
                        <div className="mt-2">
                          <Link href="/login" className="text-primary font-medium underline">
                            Go to sign in page
                          </Link>
                        </div>
                      )}
                    </div>
                  )}

                  <Button type="submit" className="mt-2 w-full" disabled={loading}>
                    {loading ? 'Creating account...' : 'Create account'}
                  </Button>
                </form>

                <Button variant="outline" className="mt-4 w-full" onClick={handleGoogleSignup} disabled={loading}>
                  <FcGoogle className="mr-2 size-5" />
                  Sign up with Google
                </Button>

                <div className="text-muted-foreground mx-auto mt-8 flex justify-center gap-1 text-sm">
                  <p>Already have an account?</p>
                  <Link href="/login" className="text-primary font-medium">
                    Log in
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

export default Signup
