'use client'

import { motion } from 'framer-motion'
import { TrendingUp, Globe, Newspaper, AlertTriangle, Sparkles, BarChart, Users, Target, Eye, ExternalLink, ArrowUp, ArrowDown } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export function MarketIntelView() {
  const marketTrends = [
    {
      id: 1,
      title: 'AI Integration Becoming Table Stakes',
      category: 'Technology',
      impact: 'High',
      relevance: 95,
      summary: 'Major competitors are rapidly integrating AI features. 78% of enterprise customers now expect AI capabilities.',
      source: 'Gartner Research',
      date: '2 hours ago',
      actionRequired: true,
      trend: 'up'
    },
    {
      id: 2,
      title: 'Shift to Usage-Based Pricing Models',
      category: 'Business Model',
      impact: 'Medium',
      relevance: 82,
      summary: 'Industry moving from seat-based to consumption pricing. Early adopters seeing 23% revenue increase.',
      source: 'McKinsey Report',
      date: '5 hours ago',
      actionRequired: false,
      trend: 'up'
    },
    {
      id: 3,
      title: 'New Privacy Regulations in EU',
      category: 'Regulatory',
      impact: 'High',
      relevance: 88,
      summary: 'New data privacy laws taking effect Q2 2024. Compliance required for all EU operations.',
      source: 'EU Commission',
      date: '1 day ago',
      actionRequired: true,
      trend: 'neutral'
    },
    {
      id: 4,
      title: 'Mobile-First Strategy Dominance',
      category: 'User Behavior',
      impact: 'Medium',
      relevance: 76,
      summary: '67% of users now prefer mobile apps over web. Desktop usage declining 12% YoY.',
      source: 'App Annie Analytics',
      date: '2 days ago',
      actionRequired: false,
      trend: 'up'
    }
  ]

  const competitorMoves = [
    {
      competitor: 'TechCorp',
      logo: '🏢',
      action: 'Launched AI Assistant Feature',
      impact: 'Direct Competition',
      details: 'Released GPT-4 powered assistant with 50+ integrations',
      date: 'Yesterday',
      threatLevel: 'high'
    },
    {
      competitor: 'DataFlow Inc',
      logo: '📊',
      action: 'Acquired StartupXYZ for $230M',
      impact: 'Market Consolidation',
      details: 'Expanding into adjacent market segments',
      date: '3 days ago',
      threatLevel: 'medium'
    },
    {
      competitor: 'CloudBase',
      logo: '☁️',
      action: 'Price Reduction - 30% Off Enterprise',
      impact: 'Pricing Pressure',
      details: 'Aggressive pricing strategy to gain market share',
      date: '1 week ago',
      threatLevel: 'high'
    },
    {
      competitor: 'InnovateLabs',
      logo: '🚀',
      action: 'Partnership with Microsoft',
      impact: 'Strategic Alliance',
      details: 'Deep integration with Microsoft 365 suite',
      date: '2 weeks ago',
      threatLevel: 'medium'
    }
  ]

  const marketMetrics = [
    { 
      label: 'Market Size',
      value: '$4.2B',
      change: '+18%',
      trend: 'up',
      description: 'Total addressable market'
    },
    {
      label: 'Market Share',
      value: '12.3%',
      change: '+2.1%',
      trend: 'up',
      description: 'Current position'
    },
    {
      label: 'Growth Rate',
      value: '34%',
      change: '+5%',
      trend: 'up',
      description: 'YoY growth'
    },
    {
      label: 'Competition',
      value: '147',
      change: '+23',
      trend: 'down',
      description: 'Active competitors'
    }
  ]

  const customerInsights = [
    {
      segment: 'Enterprise',
      satisfaction: 4.2,
      churn: 5.2,
      growth: '+23%',
      needs: ['Advanced security', 'Custom integrations', 'Dedicated support']
    },
    {
      segment: 'Mid-Market',
      satisfaction: 4.5,
      churn: 8.1,
      growth: '+45%',
      needs: ['Cost efficiency', 'Easy onboarding', 'Scalability']
    },
    {
      segment: 'SMB',
      satisfaction: 4.1,
      churn: 12.3,
      growth: '+67%',
      needs: ['Simple pricing', 'Self-service', 'Mobile apps']
    }
  ]

  const aiRecommendations = [
    {
      priority: 'Critical',
      recommendation: 'Accelerate AI roadmap to match competitor offerings',
      rationale: 'Competitors gaining 3x faster adoption with AI features',
      estimatedImpact: '+$2.3M ARR'
    },
    {
      priority: 'High',
      recommendation: 'Launch usage-based pricing pilot',
      rationale: 'Market shifting, early movers seeing revenue uplift',
      estimatedImpact: '+15% revenue'
    },
    {
      priority: 'Medium',
      recommendation: 'Expand mobile capabilities',
      rationale: 'Mobile usage growing 45% YoY in target segments',
      estimatedImpact: '+8% retention'
    }
  ]

  return (
    <div className="space-y-6">
      {/* AI Market Intelligence Alert */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-2xl p-6"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-white/20 rounded-xl backdrop-blur">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Competitive Alert</h3>
              <p className="text-white/90">
                3 competitors launched AI features this week. Market analysis suggests immediate action required.
              </p>
            </div>
          </div>
          <Button className="bg-white text-orange-600 hover:bg-white/90">
            View Analysis
            <Sparkles className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </motion.div>

      {/* Market Metrics */}
      <div className="grid grid-cols-4 gap-4">
        {marketMetrics.map((metric, index) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-500">{metric.label}</span>
                  <div className={`flex items-center text-sm ${
                    metric.trend === 'up' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {metric.trend === 'up' ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />}
                    <span>{metric.change}</span>
                  </div>
                </div>
                <p className="text-2xl font-bold text-gray-900">{metric.value}</p>
                <p className="text-xs text-gray-500 mt-1">{metric.description}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Market Trends */}
        <div className="col-span-2">
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <TrendingUp className="h-5 w-5 text-blue-500" />
                  <CardTitle>Market Trends & Insights</CardTitle>
                </div>
                <Button size="sm" variant="outline">
                  <Globe className="h-4 w-4 mr-2" />
                  Sources
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {marketTrends.map((trend, index) => (
                  <motion.div
                    key={trend.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="p-4 border rounded-xl hover:shadow-sm transition-shadow"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <h4 className="font-semibold text-gray-900">{trend.title}</h4>
                          {trend.actionRequired && (
                            <span className="px-2 py-1 bg-red-100 text-red-700 rounded-full text-xs">
                              Action Required
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 mb-3">{trend.summary}</p>
                        <div className="flex items-center space-x-4 text-xs">
                          <span className="text-gray-500">{trend.source}</span>
                          <span className="text-gray-500">{trend.date}</span>
                          <span className={`px-2 py-1 rounded ${
                            trend.impact === 'High' ? 'bg-red-100 text-red-700' :
                            'bg-yellow-100 text-yellow-700'
                          }`}>
                            {trend.impact} Impact
                          </span>
                        </div>
                      </div>
                      <div className="text-right ml-4">
                        <div className="text-lg font-bold text-gray-900">{trend.relevance}%</div>
                        <p className="text-xs text-gray-500">Relevance</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Competitor Activity */}
          <Card className="border-0 shadow-sm mt-6">
            <CardHeader>
              <div className="flex items-center space-x-2">
                <Eye className="h-5 w-5 text-purple-500" />
                <CardTitle>Competitor Activity</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {competitorMoves.map((move, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-start space-x-4 p-3 bg-gray-50 rounded-lg"
                  >
                    <div className="text-2xl">{move.logo}</div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-medium text-gray-900">{move.competitor}</h4>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          move.threatLevel === 'high' ? 'bg-red-100 text-red-700' :
                          'bg-yellow-100 text-yellow-700'
                        }`}>
                          {move.threatLevel === 'high' ? 'High Threat' : 'Medium Threat'}
                        </span>
                      </div>
                      <p className="text-sm font-medium text-gray-700 mb-1">{move.action}</p>
                      <p className="text-xs text-gray-600 mb-2">{move.details}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500">{move.impact}</span>
                        <span className="text-xs text-gray-500">{move.date}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* AI Recommendations */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <div className="flex items-center space-x-2">
                <Sparkles className="h-5 w-5 text-yellow-500" />
                <CardTitle className="text-base">AI Recommendations</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {aiRecommendations.map((rec, index) => (
                  <div key={index} className="p-3 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-xs font-medium px-2 py-1 rounded ${
                        rec.priority === 'Critical' ? 'bg-red-100 text-red-700' :
                        rec.priority === 'High' ? 'bg-orange-100 text-orange-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {rec.priority}
                      </span>
                      <span className="text-xs font-medium text-green-600">{rec.estimatedImpact}</span>
                    </div>
                    <h4 className="text-sm font-medium text-gray-900 mb-1">{rec.recommendation}</h4>
                    <p className="text-xs text-gray-600">{rec.rationale}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Customer Segments */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <div className="flex items-center space-x-2">
                <Users className="h-5 w-5 text-green-500" />
                <CardTitle className="text-base">Customer Insights</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {customerInsights.map((segment, index) => (
                  <div key={index} className="p-3 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900">{segment.segment}</h4>
                      <span className="text-sm font-medium text-green-600">{segment.growth}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs mb-2">
                      <div>
                        <span className="text-gray-500">Satisfaction:</span>
                        <span className="ml-1 font-medium">{segment.satisfaction}/5</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Churn:</span>
                        <span className="ml-1 font-medium">{segment.churn}%</span>
                      </div>
                    </div>
                    <div className="space-y-1">
                      {segment.needs.slice(0, 2).map((need, i) => (
                        <div key={i} className="text-xs text-gray-600">• {need}</div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Intel Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start" size="sm">
                  <BarChart className="h-4 w-4 mr-2" />
                  Competitive Analysis
                </Button>
                <Button variant="outline" className="w-full justify-start" size="sm">
                  <Target className="h-4 w-4 mr-2" />
                  Market Positioning
                </Button>
                <Button variant="outline" className="w-full justify-start" size="sm">
                  <Newspaper className="h-4 w-4 mr-2" />
                  Industry Reports
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}