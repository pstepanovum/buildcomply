//==============================================================
// FILE: (landing)/contexts/AuthContext.tsx
//==============================================================

'use client'

import { createContext, useContext, useEffect, useState, useMemo } from 'react'
import type { FC } from 'react'

import { User, onAuthStateChanged, signOut } from 'firebase/auth'
import { doc, getDoc } from 'firebase/firestore'

import { auth, db } from '@/lib/firebase'

export type SubscriptionTier = 'free' | 'starter' | 'professional' | 'enterprise'

export interface UserProfile {
  uid: string
  name: string
  email: string
  subscriptionTier: SubscriptionTier
  createdAt: string
}

interface AuthContextType {
  user: User | null
  userProfile: UserProfile | null
  loading: boolean
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

interface AuthProviderProps {
  children: React.ReactNode
}

export const AuthProvider: FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect((): (() => void) => {
    const unsubscribe = onAuthStateChanged(auth, async (user): Promise<void> => {
      setUser(user)

      if (user) {
        try {
          const userDoc = await getDoc(doc(db, 'users', user.uid))
          if (userDoc.exists()) {
            setUserProfile(userDoc.data() as UserProfile)
          }
        } catch (err) {
          console.error('Error fetching user profile:', err)
        }
      } else {
        setUserProfile(null)
      }

      setLoading(false)
    })

    return unsubscribe
  }, [])

  const logout = async (): Promise<void> => {
    try {
      await signOut(auth)
      setUser(null)
      setUserProfile(null)
    } catch (err) {
      console.error('Error during logout:', err)
    }
  }

  const contextValue = useMemo(
    () => ({
      user,
      userProfile,
      loading,
      logout,
    }),
    [user, userProfile, loading],
  )

  return <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
}

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
