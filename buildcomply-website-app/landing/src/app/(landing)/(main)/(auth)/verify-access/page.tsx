// ==============================================================
// FILE: (landing)/(main)/(auth)/verify-access/page.tsx
// ==============================================================

'use client'

import { useState } from 'react'
import type { FC } from 'react'

import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

import { doc, getDoc, updateDoc } from 'firebase/firestore'

import CreamContainer from '@/app/(landing)/components/layout/cream-container'
import { Button } from '@/app/(landing)/components/ui/button'
import { Card, CardContent, CardHeader } from '@/app/(landing)/components/ui/card'
import { Input } from '@/app/(landing)/components/ui/input'
import { auth, db } from '@/lib/firebase'

const VerifyAccess: FC = () => {
  const [accessCode, setAccessCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  const handleVerifyAccess = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault()
    if (!accessCode.trim()) return

    setLoading(true)
    setError('')

    try {
      // Check if access code exists in the collection
      const codeDoc = await getDoc(doc(db, 'access-codes', accessCode.toUpperCase()))

      if (!codeDoc.exists()) {
        setError('Invalid access code. Please check and try again.')
        return
      }

      // Get current user from auth
      const user = auth.currentUser
      if (!user) {
        setError('Please sign up first before verifying access code.')
        return
      }

      // Update user profile to mark as verified and add access code
      await updateDoc(doc(db, 'users', user.uid), {
        isVerified: true,
        accessCode: accessCode.toUpperCase(),
        verifiedAt: new Date().toISOString(),
      })

      // Redirect to dashboard
      router.push('/dashboard')
    } catch (err) {
      console.error('Error verifying access code:', err)
      setError('An error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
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
                <p className="mb-2 text-2xl font-bold">Verify Access Code</p>
                <p className="text-muted-foreground text-center">
                  Enter your access code to complete registration and access the dashboard.
                </p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleVerifyAccess} className="grid gap-4">
                  <div>
                    <Input
                      type="text"
                      name="accessCode"
                      placeholder="Enter your access code"
                      value={accessCode}
                      onChange={(e) => setAccessCode(e.target.value)}
                      required
                      disabled={loading}
                    />
                    <p className="text-muted-foreground mt-1 text-sm">Enter the code exactly as provided.</p>
                  </div>

                  {error && <div className="text-sm text-red-500">{error}</div>}

                  <Button type="submit" className="mt-2 w-full" disabled={loading || !accessCode.trim()}>
                    {loading ? 'Verifying...' : 'Verify Access Code'}
                  </Button>
                </form>

                <div className="text-muted-foreground mx-auto mt-8 flex justify-center gap-1 text-sm">
                  <p>Need to create an account?</p>
                  <Link href="/signup" className="text-primary font-medium">
                    Sign up first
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

export default VerifyAccess
