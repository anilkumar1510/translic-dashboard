'use client'

import { motion } from 'framer-motion'
import { Shield, Package, DollarSign, Crown, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { useAuth } from '@/contexts/AuthContext'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const roles = [
  {
    id: 'admin',
    title: 'Admin',
    description: 'System administration & user management',
    icon: Shield,
    color: 'from-orange-400 to-red-500',
    bgColor: 'bg-orange-500'
  },
  {
    id: 'product',
    title: 'Product Manager',
    description: 'Product development & roadmap planning',
    icon: Package,
    color: 'from-green-400 to-teal-500',
    bgColor: 'bg-green-500'
  },
  {
    id: 'finance',
    title: 'Finance Head',
    description: 'Financial reports & budget management',
    icon: DollarSign,
    color: 'from-blue-400 to-indigo-500',
    bgColor: 'bg-blue-500'
  },
  {
    id: 'ceo',
    title: 'CEO',
    description: 'Executive dashboard & strategic overview',
    icon: Crown,
    color: 'from-yellow-400 to-orange-500',
    bgColor: 'bg-yellow-500'
  }
]

export default function LoginPage() {
  const { login } = useAuth()

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700 flex items-center justify-center p-6">
      <div className="w-full max-w-4xl">
        <Link href="/" className="inline-flex items-center text-white mb-8 hover:text-white/80 transition">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Home
        </Link>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="bg-white/95 backdrop-blur border-0 shadow-2xl">
            <CardHeader className="text-center pb-8">
              <CardTitle className="text-3xl font-bold">Welcome to Translic</CardTitle>
              <CardDescription className="text-lg mt-2">
                Choose your role to access the dashboard
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                {roles.map((role, index) => {
                  const Icon = role.icon
                  return (
                    <motion.div
                      key={role.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => login(role.id as any)}
                      className="cursor-pointer"
                    >
                      <Card className="hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20">
                        <CardContent className="p-6">
                          <div className="flex items-start space-x-4">
                            <div className={`p-3 rounded-xl bg-gradient-to-br ${role.color}`}>
                              <Icon className="h-6 w-6 text-white" />
                            </div>
                            <div className="flex-1">
                              <h3 className="font-semibold text-lg mb-1">{role.title}</h3>
                              <p className="text-sm text-muted-foreground">{role.description}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  )
                })}
              </div>
              <div className="mt-8 text-center text-sm text-muted-foreground">
                <p>Demo Mode - Click any role to login instantly</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}