'use client'

import { motion } from 'framer-motion'
import { BarChart3, TrendingUp, Users, Clock, DollarSign, Activity, PieChart, ArrowUp, ArrowDown, Minus } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export function AnalyticsView() {
  const metrics = [
    { 
      title: 'Monthly Active Users',
      value: '284.7K',
      change: '+18.2%',
      trend: 'up',
      sparkline: [40, 45, 38, 52, 48, 65, 70, 72],
      icon: Users,
      color: 'blue'
    },
    {
      title: 'Average Session Time',
      value: '24m 36s',
      change: '+5.4%',
      trend: 'up',
      sparkline: [20, 22, 21, 23, 24, 23, 25, 24],
      icon: Clock,
      color: 'green'
    },
    {
      title: 'Revenue per User',
      value: '$47.82',
      change: '-2.1%',
      trend: 'down',
      sparkline: [50, 48, 49, 47, 48, 46, 47, 48],
      icon: DollarSign,
      color: 'purple'
    },
    {
      title: 'Feature Adoption Rate',
      value: '73.4%',
      change: '0%',
      trend: 'neutral',
      sparkline: [73, 73, 74, 73, 73, 73, 73, 73],
      icon: Activity,
      color: 'orange'
    }
  ]

  const featureUsage = [
    { name: 'Dashboard', users: 98542, percentage: 98, growth: '+12%' },
    { name: 'Analytics', users: 78234, percentage: 78, growth: '+18%' },
    { name: 'Collaboration', users: 65432, percentage: 65, growth: '+34%' },
    { name: 'AI Assistant', users: 45678, percentage: 45, growth: '+67%' },
    { name: 'Mobile App', users: 34567, percentage: 34, growth: '+23%' }
  ]

  const userSegments = [
    { segment: 'Enterprise', value: 35, color: 'bg-blue-500' },
    { segment: 'Pro', value: 28, color: 'bg-green-500' },
    { segment: 'Business', value: 22, color: 'bg-purple-500' },
    { segment: 'Free', value: 15, color: 'bg-gray-400' }
  ]

  const conversionFunnel = [
    { stage: 'Visitors', value: 100000, percentage: 100 },
    { stage: 'Sign-ups', value: 45000, percentage: 45 },
    { stage: 'Active Users', value: 28000, percentage: 28 },
    { stage: 'Paid Users', value: 8400, percentage: 8.4 },
    { stage: 'Premium Users', value: 2100, percentage: 2.1 }
  ]

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-4 gap-6">
        {metrics.map((metric, index) => {
          const Icon = metric.icon
          return (
            <motion.div
              key={metric.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="border-0 shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-xl bg-${metric.color}-50`}>
                      <Icon className={`h-5 w-5 text-${metric.color}-500`} />
                    </div>
                    <div className={`flex items-center space-x-1 text-sm ${
                      metric.trend === 'up' ? 'text-green-600' :
                      metric.trend === 'down' ? 'text-red-600' :
                      'text-gray-600'
                    }`}>
                      {metric.trend === 'up' && <ArrowUp className="h-3 w-3" />}
                      {metric.trend === 'down' && <ArrowDown className="h-3 w-3" />}
                      {metric.trend === 'neutral' && <Minus className="h-3 w-3" />}
                      <span>{metric.change}</span>
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-1">{metric.value}</h3>
                  <p className="text-sm text-gray-500 mb-3">{metric.title}</p>
                  
                  {/* Mini Sparkline */}
                  <div className="h-8 flex items-end space-x-1">
                    {metric.sparkline.map((value, i) => (
                      <div
                        key={i}
                        className={`flex-1 bg-${metric.color}-200 rounded-t`}
                        style={{ height: `${(value / Math.max(...metric.sparkline)) * 32}px` }}
                      />
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Feature Usage */}
        <Card className="border-0 shadow-sm col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <BarChart3 className="h-5 w-5 text-blue-500" />
                <CardTitle>Feature Usage</CardTitle>
              </div>
              <Button size="sm" variant="outline">Export</Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {featureUsage.map((feature, index) => (
                <motion.div
                  key={feature.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <span className="font-medium text-gray-900">{feature.name}</span>
                      <span className="text-sm text-gray-500">{feature.users.toLocaleString()} users</span>
                    </div>
                    <span className="text-sm font-medium text-green-600">{feature.growth}</span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 rounded-full">
                    <motion.div
                      className="h-2 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${feature.percentage}%` }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* User Segments */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <div className="flex items-center space-x-2">
              <PieChart className="h-5 w-5 text-purple-500" />
              <CardTitle>User Segments</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="relative h-48 mb-4">
              <svg viewBox="0 0 200 200" className="w-full h-full">
                {(() => {
                  let cumulativePercentage = 0
                  return userSegments.map((segment, index) => {
                    const startAngle = (cumulativePercentage * 360) / 100
                    const endAngle = ((cumulativePercentage + segment.value) * 360) / 100
                    cumulativePercentage += segment.value
                    
                    const start = polarToCartesian(100, 100, 80, endAngle)
                    const end = polarToCartesian(100, 100, 80, startAngle)
                    const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1"
                    
                    return (
                      <path
                        key={index}
                        d={`M 100 100 L ${start.x} ${start.y} A 80 80 0 ${largeArcFlag} 0 ${end.x} ${end.y} Z`}
                        className={segment.color}
                        opacity="0.9"
                      />
                    )
                  })
                })()}
                <circle cx="100" cy="100" r="40" className="fill-white" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">100%</p>
                  <p className="text-xs text-gray-500">Total Users</p>
                </div>
              </div>
            </div>
            <div className="space-y-2">
              {userSegments.map((segment, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className={`w-3 h-3 rounded ${segment.color}`} />
                    <span className="text-sm text-gray-700">{segment.segment}</span>
                  </div>
                  <span className="text-sm font-medium text-gray-900">{segment.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Conversion Funnel */}
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Conversion Funnel</CardTitle>
            <div className="flex items-center space-x-2">
              <Button size="sm" variant="outline">Last 30 Days</Button>
              <Button size="sm" variant="outline">Configure</Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {conversionFunnel.map((stage, index) => (
              <motion.div
                key={stage.stage}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-900">{stage.stage}</span>
                  <div className="flex items-center space-x-3">
                    <span className="text-sm text-gray-600">{stage.value.toLocaleString()}</span>
                    <span className="text-sm font-medium text-gray-900">{stage.percentage}%</span>
                  </div>
                </div>
                <div className="w-full h-8 bg-gradient-to-r from-blue-100 to-purple-100 rounded"
                     style={{ width: `${stage.percentage}%` }}>
                  <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded"
                       style={{ width: '100%' }} />
                </div>
                {index < conversionFunnel.length - 1 && (
                  <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2">
                    <ArrowDown className="h-4 w-4 text-gray-400" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function polarToCartesian(centerX: number, centerY: number, radius: number, angleInDegrees: number) {
  const angleInRadians = (angleInDegrees - 90) * Math.PI / 180.0
  return {
    x: centerX + (radius * Math.cos(angleInRadians)),
    y: centerY + (radius * Math.sin(angleInRadians))
  }
}