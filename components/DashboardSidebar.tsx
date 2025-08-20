'use client'

import { useAuth } from '@/contexts/AuthContext'
import { cn } from '@/lib/utils'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LogOut } from 'lucide-react'
import { Button } from './ui/button'

interface SidebarItem {
  title: string
  href: string
  icon: React.ReactNode
}

interface DashboardSidebarProps {
  title: string
  items: SidebarItem[]
}

export function DashboardSidebar({ title, items }: DashboardSidebarProps) {
  const { logout } = useAuth()
  const pathname = usePathname()

  return (
    <aside className="w-64 bg-white border-r min-h-screen">
      <div className="p-6 border-b">
        <h2 className="text-xl font-bold">{title}</h2>
      </div>
      <nav className="p-4">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors mb-2",
              pathname === item.href
                ? "bg-primary/10 text-primary"
                : "hover:bg-gray-100"
            )}
          >
            {item.icon}
            <span>{item.title}</span>
          </Link>
        ))}
      </nav>
      <div className="absolute bottom-4 left-4 right-4">
        <Button
          variant="outline"
          className="w-full"
          onClick={logout}
        >
          <LogOut className="mr-2 h-4 w-4" />
          Logout
        </Button>
      </div>
    </aside>
  )
}