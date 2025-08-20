'use client'

import { DashboardSidebar } from '@/components/DashboardSidebar'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Package, Zap, CheckCircle, Users, Clock, BarChart3 } from 'lucide-react'
import { motion } from 'framer-motion'

const sidebarItems = [
  { title: 'Roadmap', href: '/dashboard/product', icon: <Package className="h-5 w-5" /> },
  { title: 'Features', href: '/dashboard/product/features', icon: <Zap className="h-5 w-5" /> },
  { title: 'Sprints', href: '/dashboard/product/sprints', icon: <CheckCircle className="h-5 w-5" /> },
  { title: 'Team', href: '/dashboard/product/team', icon: <Users className="h-5 w-5" /> },
]

const tasks = {
  backlog: [
    { id: 1, title: 'AI-powered content generation', priority: 'high', points: 8, assignee: 'JD' },
    { id: 2, title: 'Collaborative editing features', priority: 'medium', points: 5, assignee: 'AS' },
    { id: 3, title: 'Mobile responsiveness', priority: 'low', points: 3, assignee: 'MK' },
  ],
  inProgress: [
    { id: 4, title: 'Design template library', priority: 'high', points: 5, assignee: 'RB' },
    { id: 5, title: 'Analytics dashboard', priority: 'medium', points: 8, assignee: 'TW' },
  ],
  review: [
    { id: 6, title: 'Video export functionality', priority: 'medium', points: 13, assignee: 'LC' },
    { id: 7, title: 'Dark mode support', priority: 'low', points: 3, assignee: 'PH' },
  ],
  done: [
    { id: 8, title: 'User authentication', priority: 'high', points: 8, assignee: 'JD' },
    { id: 9, title: 'Performance optimization', priority: 'medium', points: 5, assignee: 'KL' },
  ],
}

const metrics = [
  { title: 'Velocity', value: '42 pts/sprint', trend: 'up' },
  { title: 'Feature Adoption', value: '78%', trend: 'up' },
  { title: 'User Satisfaction', value: '4.6/5.0', trend: 'stable' },
]

export default function ProductDashboard() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <DashboardSidebar title="Product Hub" items={sidebarItems} />
      
      <main className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Product Development</h1>
          <p className="text-muted-foreground">Q1 2024 - Visual Storytelling Enhancement</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{metric.value}</div>
                  <div className="flex items-center text-xs text-muted-foreground">
                    {metric.trend === 'up' && <span className="text-green-500">↑ Improving</span>}
                    {metric.trend === 'stable' && <span className="text-blue-500">→ Stable</span>}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {Object.entries(tasks).map(([status, items]) => (
            <div key={status}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold capitalize">{status.replace(/([A-Z])/g, ' $1').trim()}</h3>
                <span className="text-sm text-muted-foreground">{items.length}</span>
              </div>
              <div className="space-y-3">
                {items.map((task) => (
                  <motion.div
                    key={task.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    whileHover={{ scale: 1.02 }}
                  >
                    <Card className="cursor-pointer hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className={`text-xs px-2 py-1 rounded ${
                            task.priority === 'high' ? 'bg-red-100 text-red-700' :
                            task.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-blue-100 text-blue-700'
                          }`}>
                            {task.priority}
                          </span>
                          <span className="text-xs text-muted-foreground">{task.points} pts</span>
                        </div>
                        <h4 className="text-sm font-medium mb-2">{task.title}</h4>
                        <div className="flex justify-end">
                          <div className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs">
                            {task.assignee}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}