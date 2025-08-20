'use client'

import { DashboardSidebar } from '@/components/DashboardSidebar'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Users, Shield, Server, HardDrive, Activity, AlertTriangle, CheckCircle, XCircle } from 'lucide-react'
import { motion } from 'framer-motion'

const sidebarItems = [
  { title: 'Dashboard', href: '/dashboard/admin', icon: <Shield className="h-5 w-5" /> },
  { title: 'Users', href: '/dashboard/admin/users', icon: <Users className="h-5 w-5" /> },
  { title: 'Security', href: '/dashboard/admin/security', icon: <Shield className="h-5 w-5" /> },
  { title: 'System', href: '/dashboard/admin/system', icon: <Server className="h-5 w-5" /> },
]

const stats = [
  { title: 'Total Users', value: '2,847', change: '+12%', icon: Users, color: 'text-blue-500' },
  { title: 'Server Status', value: '99.9%', change: 'Uptime', icon: Server, color: 'text-green-500' },
  { title: 'Security Events', value: '24', change: 'Last 24h', icon: Shield, color: 'text-orange-500' },
  { title: 'Storage Used', value: '67.8%', change: '324GB/478GB', icon: HardDrive, color: 'text-purple-500' },
]

const activities = [
  { user: 'John Doe', action: 'created new account', time: '2 minutes ago', type: 'create' },
  { user: 'Jane Smith', action: 'updated profile settings', time: '15 minutes ago', type: 'update' },
  { user: 'Admin', action: 'removed inactive users', time: '1 hour ago', type: 'delete' },
  { user: 'System', action: 'blocked suspicious login', time: '3 hours ago', type: 'security' },
]

const logs = [
  { time: '14:23:45', level: 'INFO', message: 'Database backup completed successfully', color: 'text-blue-500' },
  { time: '14:18:12', level: 'WARN', message: 'High memory usage detected (87%)', color: 'text-yellow-500' },
  { time: '13:45:33', level: 'ERROR', message: 'Failed to connect to email service', color: 'text-red-500' },
  { time: '13:30:00', level: 'INFO', message: 'Scheduled maintenance started', color: 'text-blue-500' },
]

export default function AdminDashboard() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <DashboardSidebar title="Admin Panel" items={sidebarItems} />
      
      <main className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">System Administration</h1>
          <p className="text-muted-foreground">Monitor and manage your system</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                    <Icon className={`h-4 w-4 ${stat.color}`} />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <p className="text-xs text-muted-foreground">{stat.change}</p>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent User Activity</CardTitle>
              <CardDescription>Latest actions in your system</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {activities.map((activity, i) => (
                  <div key={i} className="flex items-center space-x-4">
                    <div className={`w-2 h-2 rounded-full ${
                      activity.type === 'create' ? 'bg-green-500' :
                      activity.type === 'update' ? 'bg-blue-500' :
                      activity.type === 'delete' ? 'bg-red-500' :
                      'bg-orange-500'
                    }`} />
                    <div className="flex-1">
                      <p className="text-sm">
                        <span className="font-medium">{activity.user}</span> {activity.action}
                      </p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>System Logs</CardTitle>
              <CardDescription>Recent system events</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 font-mono text-sm">
                {logs.map((log, i) => (
                  <div key={i} className="flex items-start space-x-4">
                    <span className="text-xs text-muted-foreground">{log.time}</span>
                    <span className={`font-medium ${log.color}`}>{log.level}</span>
                    <span className="flex-1 text-xs">{log.message}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}