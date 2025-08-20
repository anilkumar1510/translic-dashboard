'use client'

import { DashboardSidebar } from '@/components/DashboardSidebar'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Crown, TrendingUp, Globe, Users, Target, AlertCircle } from 'lucide-react'
import { motion } from 'framer-motion'

const sidebarItems = [
  { title: 'Strategic Overview', href: '/dashboard/ceo', icon: <Crown className="h-5 w-5" /> },
  { title: 'Performance', href: '/dashboard/ceo/performance', icon: <TrendingUp className="h-5 w-5" /> },
  { title: 'Market Position', href: '/dashboard/ceo/market', icon: <Globe className="h-5 w-5" /> },
  { title: 'Leadership', href: '/dashboard/ceo/leadership', icon: <Users className="h-5 w-5" /> },
]

const kpis = [
  { title: 'Company Valuation', value: '$45.8M', change: '+28% YoY', period: 'Q1 2024', trend: 'up' },
  { title: 'Market Share', value: '18.4%', change: '+3.2 pts', period: 'Industry', trend: 'up' },
  { title: 'Employee NPS', value: '72', change: '+8 pts', period: 'Latest Survey', trend: 'up' },
  { title: 'Customer Retention', value: '94.3%', change: 'Stable', period: 'Annual', trend: 'stable' },
]

const strategicInitiatives = [
  { title: 'Global Expansion', progress: 68, status: 'on-track', description: 'Entering 3 new markets in APAC by Q3 2024' },
  { title: 'AI Integration', progress: 85, status: 'ahead', description: 'AI-powered features across all products' },
  { title: 'Talent Acquisition', progress: 42, status: 'at-risk', description: 'Hiring 50 senior engineers and specialists' },
]

const decisions = [
  { title: 'Acquisition of DataViz Inc.', priority: 'high', deadline: 'Feb 15, 2024', description: 'Strategic acquisition for visualization' },
  { title: 'Q2 Budget Allocation', priority: 'medium', deadline: 'Mar 1, 2024', description: '$3.2M budget for Q2 operations' },
  { title: 'Office Expansion Plans', priority: 'low', deadline: 'Mar 30, 2024', description: 'New office for engineering team' },
]

const businessUnits = [
  { name: 'Enterprise', revenue: '$1.2M', performance: 87, color: 'bg-green-500' },
  { name: 'SMB', revenue: '$980K', performance: 72, color: 'bg-blue-500' },
  { name: 'Consumer', revenue: '$647K', performance: 65, color: 'bg-yellow-500' },
]

export default function CEODashboard() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <DashboardSidebar title="Executive Suite" items={sidebarItems} />
      
      <main className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Executive Dashboard</h1>
          <p className="text-muted-foreground">Strategic overview and key metrics</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {kpis.map((kpi, index) => (
            <motion.div
              key={kpi.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card>
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-sm font-medium">{kpi.title}</CardTitle>
                    <span className="text-xs text-muted-foreground">{kpi.period}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{kpi.value}</div>
                  <div className="flex items-center mt-2">
                    {kpi.trend === 'up' && <TrendingUp className="h-4 w-4 text-green-500 mr-1" />}
                    <span className={`text-sm ${
                      kpi.trend === 'up' ? 'text-green-500' : 'text-gray-500'
                    }`}>
                      {kpi.change}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Strategic Initiatives</CardTitle>
              <CardDescription>Key projects and their progress</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {strategicInitiatives.map((initiative, i) => (
                  <div key={i}>
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-medium">{initiative.title}</h4>
                        <p className="text-sm text-muted-foreground">{initiative.description}</p>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded ${
                        initiative.status === 'on-track' ? 'bg-green-100 text-green-700' :
                        initiative.status === 'ahead' ? 'bg-blue-100 text-blue-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {initiative.status}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <motion.div
                          className={`h-2 rounded-full ${
                            initiative.status === 'at-risk' ? 'bg-red-500' : 'bg-green-500'
                          }`}
                          initial={{ width: 0 }}
                          animate={{ width: `${initiative.progress}%` }}
                          transition={{ duration: 0.5, delay: i * 0.1 }}
                        />
                      </div>
                      <span className="text-sm font-medium">{initiative.progress}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Business Units Performance</CardTitle>
              <CardDescription>Revenue by division</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {businessUnits.map((unit, i) => (
                  <div key={i}>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium">{unit.name}</span>
                      <span className="font-bold">{unit.revenue}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <motion.div
                        className={`${unit.color} h-3 rounded-full`}
                        initial={{ width: 0 }}
                        animate={{ width: `${unit.performance}%` }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Key Decisions Pending</CardTitle>
            <CardDescription>Items requiring executive approval</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {decisions.map((decision, i) => (
                <div key={i} className="flex items-start space-x-4 p-4 rounded-lg bg-gray-50">
                  <div className={`w-1 h-full rounded ${
                    decision.priority === 'high' ? 'bg-red-500' :
                    decision.priority === 'medium' ? 'bg-yellow-500' :
                    'bg-blue-500'
                  }`} />
                  <div className="flex-1">
                    <h4 className="font-medium">{decision.title}</h4>
                    <p className="text-sm text-muted-foreground mt-1">{decision.description}</p>
                    <p className="text-xs text-muted-foreground mt-2">Decision by: {decision.deadline}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}