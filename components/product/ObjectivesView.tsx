'use client'

import { motion } from 'framer-motion'
import { Target, TrendingUp, Users, Calendar, Plus, ChevronRight, Brain, Sparkles } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export function ObjectivesView() {
  const objectives = [
    {
      id: 1,
      title: 'Increase User Engagement',
      description: 'Boost daily active users by 40% through enhanced personalization',
      progress: 72,
      status: 'on-track',
      dueDate: 'Q2 2024',
      keyResults: [
        { title: 'Implement AI recommendations', progress: 85, owner: 'Engineering' },
        { title: 'Launch social features', progress: 60, owner: 'Product' },
        { title: 'Optimize onboarding flow', progress: 90, owner: 'Design' }
      ]
    },
    {
      id: 2,
      title: 'Expand Market Share',
      description: 'Capture 25% of enterprise segment through targeted features',
      progress: 45,
      status: 'at-risk',
      dueDate: 'Q3 2024',
      keyResults: [
        { title: 'Enterprise SSO integration', progress: 30, owner: 'Engineering' },
        { title: 'Advanced analytics dashboard', progress: 50, owner: 'Product' },
        { title: 'Compliance certifications', progress: 40, owner: 'Security' }
      ]
    }
  ]

  return (
    <div className="space-y-6">
      {/* AI Suggestion Banner */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-2xl p-6"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-white/20 rounded-xl">
              <Brain className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">AI-Generated KRA Suggestion</h3>
              <p className="text-white/90">
                Based on market trends, consider adding "Mobile-First Innovation" as a Q3 objective
              </p>
            </div>
          </div>
          <Button className="bg-white text-indigo-600 hover:bg-white/90">
            Generate KRAs
          </Button>
        </div>
      </motion.div>

      {/* Objectives Grid */}
      <div className="grid gap-6">
        {objectives.map((objective, index) => (
          <motion.div
            key={objective.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <Target className="h-5 w-5 text-indigo-500" />
                      <CardTitle className="text-xl">{objective.title}</CardTitle>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        objective.status === 'on-track' 
                          ? 'bg-green-100 text-green-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {objective.status}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-4">{objective.description}</p>
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <span className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        {objective.dueDate}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-gray-900">{objective.progress}%</div>
                    <div className="w-32 h-2 bg-gray-200 rounded-full mt-2">
                      <div 
                        className="h-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
                        style={{ width: `${objective.progress}%` }}
                      />
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <h4 className="font-medium text-gray-900 mb-4">Key Results</h4>
                <div className="space-y-3">
                  {objective.keyResults.map((kr, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">{kr.title}</p>
                        <p className="text-xs text-gray-500 mt-1">{kr.owner}</p>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-24 h-2 bg-gray-200 rounded-full">
                          <div 
                            className="h-2 bg-blue-500 rounded-full"
                            style={{ width: `${kr.progress}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium text-gray-700">{kr.progress}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Add New Objective */}
      <Card className="border-2 border-dashed border-gray-300 hover:border-gray-400 transition-colors cursor-pointer">
        <CardContent className="p-8 text-center">
          <Button variant="outline" className="mx-auto">
            <Plus className="h-4 w-4 mr-2" />
            Add New Objective
          </Button>
          <p className="text-sm text-gray-500 mt-2">
            Or let AI suggest objectives based on your business goals
          </p>
        </CardContent>
      </Card>
    </div>
  )
}