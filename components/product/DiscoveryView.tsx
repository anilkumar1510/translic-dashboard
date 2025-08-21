'use client'

import { motion } from 'framer-motion'
import { Lightbulb, Brain, Search, TrendingUp, Users, Zap, Plus, ArrowRight, Star, MessageSquare, BarChart3, Target } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useState } from 'react'

export function DiscoveryView() {
  const [selectedIdea, setSelectedIdea] = useState<number | null>(null)

  const featureIdeas = [
    {
      id: 1,
      title: 'AI-Powered Content Recommendations',
      description: 'Use machine learning to personalize content feed for each user',
      source: 'User Research',
      impact: 'High',
      effort: 'Medium',
      score: 8.5,
      votes: 145,
      comments: 23,
      status: 'Under Review',
      userPainPoint: 'Users spend too much time finding relevant content',
      potentialRevenue: '$2.3M ARR',
      marketSize: '65% of users requested this'
    },
    {
      id: 2,
      title: 'Real-time Collaboration Tools',
      description: 'Enable multiple users to work on the same document simultaneously',
      source: 'Competitor Analysis',
      impact: 'High',
      effort: 'High',
      score: 7.8,
      votes: 98,
      comments: 15,
      status: 'Researching',
      userPainPoint: 'Teams struggle with async collaboration',
      potentialRevenue: '$1.8M ARR',
      marketSize: '43% market opportunity'
    },
    {
      id: 3,
      title: 'Mobile Offline Mode',
      description: 'Allow users to access and edit content without internet connection',
      source: 'Support Tickets',
      impact: 'Medium',
      effort: 'Low',
      score: 6.9,
      votes: 76,
      comments: 12,
      status: 'Validated',
      userPainPoint: 'Lost work due to connectivity issues',
      potentialRevenue: '$800K ARR',
      marketSize: '28% of mobile users affected'
    },
    {
      id: 4,
      title: 'Advanced Analytics Dashboard',
      description: 'Provide deeper insights into user behavior and content performance',
      source: 'Sales Team',
      impact: 'Medium',
      effort: 'Medium',
      score: 7.2,
      votes: 89,
      comments: 19,
      status: 'Concept',
      userPainPoint: 'Lack of actionable insights',
      potentialRevenue: '$1.2M ARR',
      marketSize: 'Enterprise segment requirement'
    }
  ]

  const researchMethods = [
    { name: 'User Interviews', count: 47, trend: '+12', icon: Users },
    { name: 'A/B Tests', count: 8, trend: '+3', icon: BarChart3 },
    { name: 'Surveys', count: 1284, trend: '+234', icon: MessageSquare },
    { name: 'Analytics', count: '2.3M', trend: '+18%', icon: TrendingUp }
  ]

  const aiInsights = [
    {
      type: 'opportunity',
      title: 'Emerging Trend: Voice-First Features',
      description: 'Analysis shows 34% increase in voice search queries. Consider voice-enabled features.',
      confidence: 87
    },
    {
      type: 'validation',
      title: 'Feature Validation: Offline Mode',
      description: 'Based on 1,200 user surveys, offline capability ranks #3 in requested features.',
      confidence: 92
    },
    {
      type: 'prediction',
      title: 'Market Prediction: AR Integration',
      description: 'AR features expected to become standard in your industry by Q3 2025.',
      confidence: 76
    }
  ]

  return (
    <div className="space-y-6">
      {/* AI Discovery Assistant */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-2xl p-6"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-white/20 rounded-xl backdrop-blur">
              <Brain className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">AI Feature Discovery</h3>
              <p className="text-white/90">
                I've analyzed 2,847 user interactions and identified 3 high-impact feature opportunities
              </p>
            </div>
          </div>
          <Button className="bg-white text-purple-600 hover:bg-white/90">
            Generate Ideas
            <Zap className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </motion.div>

      <div className="grid grid-cols-3 gap-6">
        {/* Feature Ideas List */}
        <div className="col-span-2 space-y-4">
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Lightbulb className="h-5 w-5 text-yellow-500" />
                  <CardTitle>Feature Discovery Pipeline</CardTitle>
                </div>
                <Button size="sm" variant="outline">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Idea
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {featureIdeas.map((idea, index) => (
                  <motion.div
                    key={idea.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => setSelectedIdea(idea.id)}
                    className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                      selectedIdea === idea.id 
                        ? 'border-blue-500 bg-blue-50' 
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900 mb-1">{idea.title}</h4>
                        <p className="text-sm text-gray-600 mb-2">{idea.description}</p>
                        <div className="flex items-center space-x-4 text-xs">
                          <span className="text-gray-500">Source: {idea.source}</span>
                          <span className={`px-2 py-1 rounded-full ${
                            idea.status === 'Validated' ? 'bg-green-100 text-green-700' :
                            idea.status === 'Under Review' ? 'bg-yellow-100 text-yellow-700' :
                            idea.status === 'Researching' ? 'bg-blue-100 text-blue-700' :
                            'bg-gray-100 text-gray-700'
                          }`}>
                            {idea.status}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-gray-900">{idea.score}</div>
                        <div className="flex items-center space-x-1 text-yellow-500">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`h-3 w-3 ${i < Math.floor(idea.score / 2) ? 'fill-current' : ''}`} />
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-6">
                        <div className="flex items-center space-x-2">
                          <div className={`px-2 py-1 rounded text-xs font-medium ${
                            idea.impact === 'High' ? 'bg-red-100 text-red-700' :
                            idea.impact === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-green-100 text-green-700'
                          }`}>
                            Impact: {idea.impact}
                          </div>
                          <div className={`px-2 py-1 rounded text-xs font-medium ${
                            idea.effort === 'High' ? 'bg-red-100 text-red-700' :
                            idea.effort === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-green-100 text-green-700'
                          }`}>
                            Effort: {idea.effort}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4 text-xs text-gray-500">
                        <span className="flex items-center">
                          <Users className="h-3 w-3 mr-1" />
                          {idea.votes} votes
                        </span>
                        <span className="flex items-center">
                          <MessageSquare className="h-3 w-3 mr-1" />
                          {idea.comments}
                        </span>
                      </div>
                    </div>

                    {selectedIdea === idea.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="mt-4 pt-4 border-t border-gray-200"
                      >
                        <div className="grid grid-cols-3 gap-4 text-sm">
                          <div>
                            <p className="text-gray-500 mb-1">User Pain Point</p>
                            <p className="font-medium">{idea.userPainPoint}</p>
                          </div>
                          <div>
                            <p className="text-gray-500 mb-1">Potential Revenue</p>
                            <p className="font-medium text-green-600">{idea.potentialRevenue}</p>
                          </div>
                          <div>
                            <p className="text-gray-500 mb-1">Market Size</p>
                            <p className="font-medium">{idea.marketSize}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2 mt-4">
                          <Button size="sm" className="bg-blue-500 hover:bg-blue-600">
                            Create PRD
                            <ArrowRight className="h-3 w-3 ml-2" />
                          </Button>
                          <Button size="sm" variant="outline">
                            Run Validation
                          </Button>
                          <Button size="sm" variant="outline">
                            Estimate ROI
                          </Button>
                        </div>
                      </motion.div>
                    )}
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Research Methods */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Research Methods</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {researchMethods.map((method, index) => {
                  const Icon = method.icon
                  return (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-white rounded-lg">
                          <Icon className="h-4 w-4 text-gray-600" />
                        </div>
                        <span className="text-sm font-medium">{method.name}</span>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-gray-900">{method.count}</p>
                        <p className="text-xs text-green-600">{method.trend}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* AI Insights */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <div className="flex items-center space-x-2">
                <Brain className="h-5 w-5 text-purple-500" />
                <CardTitle className="text-base">AI Insights</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {aiInsights.map((insight, index) => (
                  <div key={index} className="p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="text-sm font-medium text-gray-900">{insight.title}</h4>
                      <span className="text-xs text-purple-600">{insight.confidence}%</span>
                    </div>
                    <p className="text-xs text-gray-600">{insight.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Discovery Tools</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start" size="sm">
                  <Search className="h-4 w-4 mr-2" />
                  Market Research
                </Button>
                <Button variant="outline" className="w-full justify-start" size="sm">
                  <Users className="h-4 w-4 mr-2" />
                  User Interviews
                </Button>
                <Button variant="outline" className="w-full justify-start" size="sm">
                  <Target className="h-4 w-4 mr-2" />
                  Competitor Analysis
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}