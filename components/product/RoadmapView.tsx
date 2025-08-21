'use client'

import { motion } from 'framer-motion'
import { GitBranch, Calendar, Flag, Zap, Users, Clock, ArrowRight, ChevronRight, AlertCircle, CheckCircle2, Play } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useState } from 'react'

export function RoadmapView() {
  const [selectedQuarter, setSelectedQuarter] = useState('Q1 2024')
  const [viewMode, setViewMode] = useState<'timeline' | 'kanban'>('timeline')

  const quarters = [
    { id: 'Q1 2024', label: 'Q1 2024', status: 'in-progress' },
    { id: 'Q2 2024', label: 'Q2 2024', status: 'planned' },
    { id: 'Q3 2024', label: 'Q3 2024', status: 'planned' },
    { id: 'Q4 2024', label: 'Q4 2024', status: 'planned' }
  ]

  const roadmapItems: Record<string, Array<{
    id: number
    title: string
    description: string
    status: string
    progress: number
    team: string
    dependencies: string[]
    milestone: string
    features: string[]
  }>> = {
    'Q1 2024': [
      {
        id: 1,
        title: 'AI Content Generation',
        description: 'Implement GPT-4 powered content creation tools',
        status: 'in-progress',
        progress: 65,
        team: 'AI Team',
        dependencies: [],
        milestone: 'Beta Launch',
        features: [
          'Text generation',
          'Image suggestions',
          'SEO optimization'
        ]
      },
      {
        id: 2,
        title: 'Mobile App Redesign',
        description: 'Complete overhaul of mobile user experience',
        status: 'in-progress',
        progress: 40,
        team: 'Mobile Team',
        dependencies: ['Design System v2'],
        milestone: 'Design Complete',
        features: [
          'New navigation',
          'Dark mode',
          'Gesture controls'
        ]
      },
      {
        id: 3,
        title: 'Enterprise SSO',
        description: 'Single sign-on for enterprise customers',
        status: 'planned',
        progress: 10,
        team: 'Security Team',
        dependencies: ['Auth Service Upgrade'],
        milestone: 'Architecture Review',
        features: [
          'SAML 2.0',
          'OAuth 2.0',
          'Active Directory'
        ]
      }
    ],
    'Q2 2024': [
      {
        id: 4,
        title: 'Analytics Dashboard 2.0',
        description: 'Advanced analytics with predictive insights',
        status: 'planned',
        progress: 0,
        team: 'Data Team',
        dependencies: ['Data Pipeline v3'],
        milestone: 'Kickoff',
        features: [
          'Real-time metrics',
          'Custom reports',
          'AI predictions'
        ]
      },
      {
        id: 5,
        title: 'Collaboration Suite',
        description: 'Real-time collaboration features',
        status: 'planned',
        progress: 0,
        team: 'Core Team',
        dependencies: ['WebSocket Infrastructure'],
        milestone: 'Planning',
        features: [
          'Live editing',
          'Comments',
          'Version control'
        ]
      }
    ],
    'Q3 2024': [
      {
        id: 6,
        title: 'Marketplace Launch',
        description: 'Third-party integrations marketplace',
        status: 'planned',
        progress: 0,
        team: 'Platform Team',
        dependencies: ['API v3', 'Developer Portal'],
        milestone: 'Concept',
        features: [
          'App store',
          'Developer tools',
          'Revenue sharing'
        ]
      }
    ],
    'Q4 2024': [
      {
        id: 7,
        title: 'AI Assistant v2',
        description: 'Next-gen AI assistant with voice capabilities',
        status: 'planned',
        progress: 0,
        team: 'AI Team',
        dependencies: ['Voice Recognition', 'NLP Engine v2'],
        milestone: 'Research',
        features: [
          'Voice commands',
          'Contextual help',
          'Proactive suggestions'
        ]
      }
    ]
  }

  const upcomingMilestones = [
    { name: 'Beta Launch - AI Content', date: 'Feb 15', status: 'on-track' },
    { name: 'Mobile App v2 Release', date: 'Mar 1', status: 'at-risk' },
    { name: 'Q1 Planning Review', date: 'Mar 15', status: 'upcoming' },
    { name: 'Enterprise Pilot', date: 'Mar 30', status: 'on-track' }
  ]

  return (
    <div className="space-y-6">
      {/* AI Roadmap Assistant */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-indigo-500 to-blue-500 text-white rounded-2xl p-6"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-white/20 rounded-xl backdrop-blur">
              <GitBranch className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">AI Roadmap Optimization</h3>
              <p className="text-white/90">
                Based on velocity trends, Q1 delivery is at 78% confidence. Consider adjusting Q2 scope.
              </p>
            </div>
          </div>
          <Button className="bg-white text-indigo-600 hover:bg-white/90">
            Optimize Roadmap
            <Zap className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </motion.div>

      {/* View Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          {quarters.map(quarter => (
            <Button
              key={quarter.id}
              variant={selectedQuarter === quarter.id ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedQuarter(quarter.id)}
              className={selectedQuarter === quarter.id ? 'bg-blue-500 hover:bg-blue-600' : ''}
            >
              {quarter.label}
              {quarter.status === 'in-progress' && (
                <Play className="h-3 w-3 ml-2" />
              )}
            </Button>
          ))}
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant={viewMode === 'timeline' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('timeline')}
          >
            Timeline
          </Button>
          <Button
            variant={viewMode === 'kanban' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('kanban')}
          >
            Kanban
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Roadmap Items */}
        <div className="col-span-2">
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Calendar className="h-5 w-5 text-blue-500" />
                  <CardTitle>{selectedQuarter} Roadmap</CardTitle>
                </div>
                <Button size="sm" variant="outline">
                  Export
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {(roadmapItems[selectedQuarter] || []).map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="border rounded-xl p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <h4 className="font-semibold text-gray-900">{item.title}</h4>
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            item.status === 'in-progress' ? 'bg-blue-100 text-blue-700' :
                            item.status === 'completed' ? 'bg-green-100 text-green-700' :
                            'bg-gray-100 text-gray-700'
                          }`}>
                            {item.status}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">{item.description}</p>
                        
                        {/* Progress Bar */}
                        {item.status === 'in-progress' && (
                          <div className="mb-3">
                            <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                              <span>Progress</span>
                              <span>{item.progress}%</span>
                            </div>
                            <div className="w-full h-2 bg-gray-200 rounded-full">
                              <div 
                                className="h-2 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full"
                                style={{ width: `${item.progress}%` }}
                              />
                            </div>
                          </div>
                        )}

                        {/* Features */}
                        <div className="flex flex-wrap gap-2 mb-3">
                          {item.features.map((feature, i) => (
                            <span key={i} className="px-2 py-1 bg-gray-100 text-gray-700 rounded-lg text-xs">
                              {feature}
                            </span>
                          ))}
                        </div>

                        {/* Meta Info */}
                        <div className="flex items-center space-x-4 text-xs text-gray-500">
                          <span className="flex items-center">
                            <Users className="h-3 w-3 mr-1" />
                            {item.team}
                          </span>
                          <span className="flex items-center">
                            <Flag className="h-3 w-3 mr-1" />
                            {item.milestone}
                          </span>
                          {item.dependencies.length > 0 && (
                            <span className="flex items-center">
                              <AlertCircle className="h-3 w-3 mr-1 text-yellow-500" />
                              {item.dependencies.length} dependencies
                            </span>
                          )}
                        </div>
                      </div>
                      
                      {/* Actions */}
                      <Button size="sm" variant="ghost">
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Upcoming Milestones */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <div className="flex items-center space-x-2">
                <Flag className="h-5 w-5 text-orange-500" />
                <CardTitle className="text-base">Upcoming Milestones</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {upcomingMilestones.map((milestone, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className={`w-2 h-2 rounded-full ${
                        milestone.status === 'on-track' ? 'bg-green-500' :
                        milestone.status === 'at-risk' ? 'bg-yellow-500' :
                        'bg-gray-400'
                      }`} />
                      <div>
                        <p className="text-sm font-medium text-gray-900">{milestone.name}</p>
                        <p className="text-xs text-gray-500">{milestone.date}</p>
                      </div>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      milestone.status === 'on-track' ? 'bg-green-100 text-green-700' :
                      milestone.status === 'at-risk' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {milestone.status}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Roadmap Health */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Roadmap Health</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">On Track</span>
                    <span className="text-sm font-medium">68%</span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 rounded-full">
                    <div className="h-2 bg-green-500 rounded-full" style={{ width: '68%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">At Risk</span>
                    <span className="text-sm font-medium">24%</span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 rounded-full">
                    <div className="h-2 bg-yellow-500 rounded-full" style={{ width: '24%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">Blocked</span>
                    <span className="text-sm font-medium">8%</span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 rounded-full">
                    <div className="h-2 bg-red-500 rounded-full" style={{ width: '8%' }} />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Roadmap Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start" size="sm">
                  <Calendar className="h-4 w-4 mr-2" />
                  Adjust Timeline
                </Button>
                <Button variant="outline" className="w-full justify-start" size="sm">
                  <Users className="h-4 w-4 mr-2" />
                  Resource Planning
                </Button>
                <Button variant="outline" className="w-full justify-start" size="sm">
                  <AlertCircle className="h-4 w-4 mr-2" />
                  Risk Assessment
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}