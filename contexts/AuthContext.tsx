'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

type UserRole = 'admin' | 'product' | 'finance' | 'ceo' | null

interface AuthContextType {
  userRole: UserRole
  login: (role: UserRole) => void
  logout: () => void
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [userRole, setUserRole] = useState<UserRole>(null)
  const router = useRouter()

  useEffect(() => {
    const storedRole = localStorage.getItem('userRole') as UserRole
    if (storedRole) {
      setUserRole(storedRole)
    }
  }, [])

  const login = (role: UserRole) => {
    setUserRole(role)
    if (role) {
      localStorage.setItem('userRole', role)
      router.push(`/dashboard/${role}`)
    }
  }

  const logout = () => {
    setUserRole(null)
    localStorage.removeItem('userRole')
    router.push('/login')
  }

  return (
    <AuthContext.Provider value={{ userRole, login, logout, isAuthenticated: !!userRole }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}