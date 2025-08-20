'use client'

import { DashboardSidebar } from '@/components/DashboardSidebar'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { DollarSign, TrendingUp, TrendingDown, PieChart, Calendar, FileText } from 'lucide-react'
import { motion } from 'framer-motion'

const sidebarItems = [
  { title: 'Overview', href: '/dashboard/finance', icon: <PieChart className="h-5 w-5" /> },
  { title: 'Revenue', href: '/dashboard/finance/revenue', icon: <TrendingUp className="h-5 w-5" /> },
  { title: 'Expenses', href: '/dashboard/finance/expenses', icon: <TrendingDown className="h-5 w-5" /> },
  { title: 'Reports', href: '/dashboard/finance/reports', icon: <FileText className="h-5 w-5" /> },
]

const financialSummary = [
  { title: 'Total Revenue', value: '$2,847,392', change: '+18.2%', trend: 'up', color: 'text-green-500' },
  { title: 'Total Expenses', value: '$1,623,847', change: '+8.4%', trend: 'up', color: 'text-red-500' },
  { title: 'Net Profit', value: '$1,223,545', change: '+32.7%', trend: 'up', color: 'text-blue-500' },
  { title: 'Profit Margin', value: '42.9%', change: '+5.3%', trend: 'up', color: 'text-purple-500' },
]

const transactions = [
  { date: '2024-01-20', description: 'Enterprise License - Acme Corp', type: 'revenue', amount: '+$45,000', status: 'completed' },
  { date: '2024-01-19', description: 'AWS Infrastructure', type: 'expense', amount: '-$8,432', status: 'completed' },
  { date: '2024-01-18', description: 'Monthly Subscriptions', type: 'revenue', amount: '+$127,843', status: 'pending' },
  { date: '2024-01-17', description: 'Marketing Campaign Q1', type: 'expense', amount: '-$25,000', status: 'completed' },
  { date: '2024-01-16', description: 'Professional Services', type: 'revenue', amount: '+$78,500', status: 'completed' },
]

const expenseBreakdown = [
  { category: 'Salaries', percentage: 35, color: 'bg-yellow-400' },
  { category: 'Marketing', percentage: 28, color: 'bg-green-400' },
  { category: 'Operations', percentage: 21, color: 'bg-blue-400' },
  { category: 'Other', percentage: 16, color: 'bg-orange-400' },
]

export default function FinanceDashboard() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <DashboardSidebar title="Finance Portal" items={sidebarItems} />
      
      <main className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Financial Overview</h1>
          <p className="text-muted-foreground">Q1 2024 Financial Performance</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {financialSummary.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{item.title}</CardTitle>
                  <DollarSign className={`h-4 w-4 ${item.color}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{item.value}</div>
                  <p className={`text-xs ${item.trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
                    {item.change} vs last quarter
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Recent Transactions</CardTitle>
                <CardDescription>Latest financial activities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {transactions.map((transaction, i) => (
                    <div key={i} className="flex items-center justify-between p-4 rounded-lg bg-gray-50">
                      <div className="flex-1">
                        <p className="font-medium">{transaction.description}</p>
                        <p className="text-sm text-muted-foreground">{transaction.date}</p>
                      </div>
                      <div className="text-right">
                        <p className={`font-bold ${
                          transaction.type === 'revenue' ? 'text-green-500' : 'text-red-500'
                        }`}>
                          {transaction.amount}
                        </p>
                        <span className={`text-xs px-2 py-1 rounded ${
                          transaction.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {transaction.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Expense Breakdown</CardTitle>
              <CardDescription>Distribution by category</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {expenseBreakdown.map((item, i) => (
                  <div key={i}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">{item.category}</span>
                      <span className="text-sm text-muted-foreground">{item.percentage}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <motion.div
                        className={`${item.color} h-2 rounded-full`}
                        initial={{ width: 0 }}
                        animate={{ width: `${item.percentage}%` }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-6 border-t">
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Total</span>
                  <span className="text-sm font-bold">100%</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}