'use client'

import { motion } from 'framer-motion'
import { Rocket, Clock, Users, CheckCircle2, AlertCircle, Activity, TrendingUp, Calendar, MoreHorizontal } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useState } from 'react'

export function ExecutionView() {
  const [selectedSprint, setSelectedSprint] = useState('Sprint 23')

  const sprintData = {
    name: 'Sprint 23',
    goal: 'Complete authentication redesign and launch beta features',
    startDate: 'Jan 15, 2024',
    endDate: 'Jan 29, 2024',
    daysLeft: 5,
    velocity: 42,
    plannedPoints: 45,
    completedPoints: 31
  }

  const kanbanColumns = {
    'To Do': [
      { id: 1, title: 'Implement OAuth 2.0', points: 5, assignee: 'JD', priority: 'high', type: 'feature' },
      { id: 2, title: 'Fix login validation bug', points: 2, assignee: 'AS', priority: 'medium', type: 'bug' },
      { id: 3, title: 'Update API documentation', points: 3, assignee: 'MK', priority: 'low', type: 'task' }
    ],
    'In Progress': [
      { id: 4, title: 'Design new onboarding flow', points: 8, assignee: 'RB', priority: 'high', type: 'feature' },
      { id: 5, title: 'Optimize database queries', points: 5, assignee: 'TW', priority: 'medium', type: 'improvement' }
    ],
    'In Review': [
      { id: 6, title: 'Mobile responsive layouts', points: 5, assignee: 'LC', priority: 'high', type: 'feature' },
      { id: 7, title: 'Unit tests for auth module', points: 3, assignee: 'PH', priority: 'medium', type: 'task' }
    ],
    'Done': [
      { id: 8, title: 'Setup CI/CD pipeline', points: 8, assignee: 'JD', priority: 'high', type: 'task' },
      { id: 9, title: 'Migrate to TypeScript', points: 13, assignee: 'KL', priority: 'medium', type: 'improvement' },
      { id: 10, title: 'Implement dark mode', points: 5, assignee: 'AS', priority: 'low', type: 'feature' }
    ]
  }

  const teamMembers = [
    { name: 'John Doe', initials: 'JD', capacity: 8, utilized: 7, status: 'active' },
    { name: 'Alice Smith', initials: 'AS', capacity: 8, utilized: 5, status: 'active' },
    { name: 'Mike Kim', initials: 'MK', capacity: 6, utilized: 3, status: 'active' },
    { name: 'Rachel Brown', initials: 'RB', capacity: 8, utilized: 8, status: 'busy' },
    { name: 'Tom Wilson', initials: 'TW', capacity: 8, utilized: 5, status: 'active' }
  ]

  const burndownData = [
    { day: 1, ideal: 45, actual: 45 },
    { day: 2, ideal: 42, actual: 43 },
    { day: 3, ideal: 39, actual: 40 },
    { day: 4, ideal: 36, actual: 38 },
    { day: 5, ideal: 33, actual: 35 },
    { day: 6, ideal: 30, actual: 31 },
    { day: 7, ideal: 27, actual: 31 },
    { day: 8, ideal: 24, actual: 29 },
    { day: 9, ideal: 21, actual: 26 },
    { day: 10, ideal: 18, actual: 14 }
  ]

  const getTypeColor = (type: string) => {
    switch(type) {
      case 'feature': return 'bg-blue-100 text-blue-700'
      case 'bug': return 'bg-red-100 text-red-700'
      case 'improvement': return 'bg-green-100 text-green-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  const getPriorityIcon = (priority: string) => {
    switch(priority) {
      case 'high': return '🔴'
      case 'medium': return '🟡'
      case 'low': return '🟢'
      default: return '⚪'
    }
  }

  return (
    <div className="space-y-6">
      {/* Sprint Overview */}
      <Card className="border-0 shadow-sm bg-gradient-to-r from-blue-50 to-indigo-50">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center space-x-3 mb-2">
                <Rocket className="h-6 w-6 text-blue-600" />
                <h2 className="text-2xl font-bold text-gray-900">{sprintData.name}</h2>
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                  {sprintData.daysLeft} days left
                </span>
              </div>
              <p className="text-gray-600 mb-4">{sprintData.goal}</p>
              <div className="flex items-center space-x-6 text-sm">
                <span className="flex items-center text-gray-500">
                  <Calendar className="h-4 w-4 mr-1" />
                  {sprintData.startDate} - {sprintData.endDate}
                </span>
                <span className="flex items-center text-gray-500">
                  <Activity className="h-4 w-4 mr-1" />
                  Velocity: {sprintData.velocity} pts
                </span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-gray-900 mb-1">
                {Math.round((sprintData.completedPoints / sprintData.plannedPoints) * 100)}%
              </div>
              <p className="text-sm text-gray-600 mb-2">Sprint Progress</p>
              <div className="w-48 h-3 bg-gray-200 rounded-full">
                <div 
                  className="h-3 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"
                  style={{ width: `${(sprintData.completedPoints / sprintData.plannedPoints) * 100}%` }}
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">
                {sprintData.completedPoints} / {sprintData.plannedPoints} points
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Kanban Board */}
      <div className="grid grid-cols-4 gap-4">
        {Object.entries(kanbanColumns).map(([column, tasks]) => (
          <div key={column} className="bg-gray-50 rounded-xl p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">{column}</h3>
              <span className="text-sm text-gray-500 bg-white px-2 py-1 rounded">
                {tasks.reduce((sum, task) => sum + task.points, 0)} pts
              </span>
            </div>
            <div className="space-y-3">
              {tasks.map((task, index) => (
                <motion.div
                  key={task.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white p-3 rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-2">
                    <span className="text-xs text-gray-500">#{task.id}</span>
                    <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                      <MoreHorizontal className="h-3 w-3" />
                    </Button>
                  </div>
                  <h4 className="text-sm font-medium text-gray-900 mb-2">{task.title}</h4>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-lg">{getPriorityIcon(task.priority)}</span>
                      <span className={`px-2 py-0.5 rounded text-xs ${getTypeColor(task.type)}`}>
                        {task.type}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-gray-500">{task.points} pts</span>
                      <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-xs font-medium">
                        {task.assignee}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            {column === 'To Do' && (
              <Button variant="outline" className="w-full mt-3" size="sm">
                + Add Task
              </Button>
            )}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Burndown Chart */}
        <Card className="border-0 shadow-sm col-span-2">
          <CardHeader>
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5 text-green-500" />
              <CardTitle>Sprint Burndown</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-end justify-between space-x-2">
              {burndownData.map((data, index) => (
                <div key={index} className="flex-1 flex flex-col items-center">
                  <div className="w-full flex flex-col items-center space-y-1">
                    <div 
                      className="w-full bg-blue-200 rounded-t"
                      style={{ height: `${(data.ideal / 45) * 200}px` }}
                    />
                    <div 
                      className="w-full bg-blue-500 rounded-t -mt-1"
                      style={{ height: `${(data.actual / 45) * 200}px`, marginTop: `-${(data.ideal / 45) * 200}px` }}
                    />
                  </div>
                  <span className="text-xs text-gray-500 mt-2">D{data.day}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-center space-x-6 mt-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-blue-200 rounded" />
                <span className="text-sm text-gray-600">Ideal</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-blue-500 rounded" />
                <span className="text-sm text-gray-600">Actual</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Team Capacity */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <div className="flex items-center space-x-2">
              <Users className="h-5 w-5 text-purple-500" />
              <CardTitle>Team Capacity</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {teamMembers.map((member, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium text-white ${
                      member.status === 'busy' ? 'bg-red-500' : 'bg-green-500'
                    }`}>
                      {member.initials}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{member.name}</p>
                      <p className="text-xs text-gray-500">{member.utilized}/{member.capacity} hrs</p>
                    </div>
                  </div>
                  <div className="w-16 h-2 bg-gray-200 rounded-full">
                    <div 
                      className={`h-2 rounded-full ${
                        member.utilized >= member.capacity ? 'bg-red-500' : 'bg-green-500'
                      }`}
                      style={{ width: `${(member.utilized / member.capacity) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}