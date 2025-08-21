'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Sparkles,
  Brain,
  Target,
  TrendingUp,
  Users,
  Calendar,
  FileText,
  MessageSquare,
  BarChart3,
  Zap,
  Globe,
  Search,
  Plus,
  ArrowRight,
  ChevronRight,
  Lightbulb,
  Rocket,
  Shield,
  AlertCircle,
  CheckCircle2,
  Clock,
  Filter,
  MoreHorizontal,
  Maximize2,
  Bot,
  Newspaper,
  PieChart,
  Activity,
  Package,
  GitBranch,
  Hash,
  Star,
  TrendingDown,
  ArrowUpRight,
  Info,
  Send
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

// Import all view components
import { ObjectivesView } from '@/components/product/ObjectivesView'
import { DiscoveryView } from '@/components/product/DiscoveryView'
import { RoadmapView } from '@/components/product/RoadmapView'
import { ExecutionView } from '@/components/product/ExecutionView'
import { AnalyticsView } from '@/components/product/AnalyticsView'
import { MarketIntelView } from '@/components/product/MarketIntelView'
import { TeamView } from '@/components/product/TeamView'

// Apple-inspired color palette
const colors = {
  blue: '#007AFF',
  green: '#34C759',
  red: '#FF3B30',
  yellow: '#FFCC00',
  purple: '#AF52DE',
  pink: '#FF2D55',
  orange: '#FF9500',
  teal: '#5AC8FA',
  indigo: '#5856D6',
  gray: '#8E8E93'
}

export default function ProductDashboard() {
  const [selectedView, setSelectedView] = useState('overview')
  const [isChatOpen, setIsChatOpen] = useState(false)

  const navigationItems = [
    { id: 'overview', label: 'Overview', icon: Globe },
    { id: 'objectives', label: 'Objectives & KRAs', icon: Target },
    { id: 'discovery', label: 'Discovery', icon: Lightbulb },
    { id: 'roadmap', label: 'Roadmap', icon: GitBranch },
    { id: 'execution', label: 'Execution', icon: Rocket },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'market', label: 'Market Intel', icon: Globe },
    { id: 'team', label: 'Team', icon: Users }
  ]

  const widgets = [
    {
      id: 'sprint-progress',
      title: 'Sprint Progress',
      value: '68%',
      trend: '+5%',
      color: colors.blue,
      icon: Activity,
      description: '14 of 21 story points completed'
    },
    {
      id: 'feature-adoption',
      title: 'Feature Adoption',
      value: '2.4K',
      trend: '+18%',
      color: colors.green,
      icon: TrendingUp,
      description: 'Users this week'
    },
    {
      id: 'customer-satisfaction',
      title: 'Customer Satisfaction',
      value: '4.8',
      trend: '+0.3',
      color: colors.purple,
      icon: Star,
      description: 'Average rating'
    },
    {
      id: 'release-health',
      title: 'Release Health',
      value: '98.5%',
      trend: 'Stable',
      color: colors.teal,
      icon: Shield,
      description: 'No critical issues'
    }
  ]

  const aiSuggestions = [
    {
      type: 'opportunity',
      title: 'User Engagement Opportunity',
      description: 'Based on usage patterns, implementing social sharing features could increase engagement by 25%',
      priority: 'high',
      icon: Sparkles,
      action: 'Generate PRD'
    },
    {
      type: 'risk',
      title: 'Technical Debt Alert',
      description: 'Authentication service needs refactoring before Q3 feature rollout',
      priority: 'medium',
      icon: AlertCircle,
      action: 'View Details'
    },
    {
      type: 'insight',
      title: 'Competitor Movement',
      description: 'Competitor X launched a similar feature. Analyzing impact on our roadmap',
      priority: 'low',
      icon: Info,
      action: 'Analyze'
    }
  ]

  const upcomingTasks = [
    { title: 'PRD Review: Mobile App v2.0', time: '10:00 AM', status: 'upcoming', team: 'Design' },
    { title: 'Sprint Planning', time: '2:00 PM', status: 'upcoming', team: 'Engineering' },
    { title: 'Customer Interview', time: '3:30 PM', status: 'upcoming', team: 'Research' },
    { title: 'Metrics Review', time: '4:00 PM', status: 'completed', team: 'Analytics' }
  ]

  const marketNews = [
    {
      title: 'AI Integration Becomes Industry Standard',
      source: 'TechCrunch',
      time: '2 hours ago',
      relevance: 'high'
    },
    {
      title: 'New Privacy Regulations in EU',
      source: 'Reuters',
      time: '5 hours ago',
      relevance: 'medium'
    },
    {
      title: 'Mobile Usage Surpasses Desktop by 40%',
      source: 'Statista',
      time: '1 day ago',
      relevance: 'high'
    }
  ]

  // Import views dynamically
  const renderContent = () => {
    console.log('Current selectedView:', selectedView)
    switch(selectedView) {
      case 'objectives':
        return <ObjectivesView />
      case 'discovery':
        return <DiscoveryView />
      case 'roadmap':
        return <RoadmapView />
      case 'execution':
        return <ExecutionView />
      case 'analytics':
        return <AnalyticsView />
      case 'market':
        return <MarketIntelView />
      case 'team':
        return <TeamView />
      default:
        return <OverviewContent />
    }
  }

  const OverviewContent = () => (
    <>
      {/* AI Insights Bar */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-2xl p-6 mb-8 shadow-lg"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-white/20 rounded-xl backdrop-blur">
              <Brain className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">AI Insight of the Day</h3>
              <p className="text-white/90">
                Your authentication feature has 40% higher adoption than industry average. Consider expanding related features.
              </p>
            </div>
          </div>
          <Button className="bg-white text-blue-600 hover:bg-white/90">
            View Analysis
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </motion.div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        {widgets.map((widget, index) => {
          const Icon = widget.icon
          return (
            <motion.div
              key={widget.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="border-0 shadow-sm hover:shadow-md transition-shadow duration-200">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className="p-3 rounded-xl"
                      style={{ backgroundColor: `${widget.color}15` }}
                    >
                      <Icon className="h-5 w-5" style={{ color: widget.color }} />
                    </div>
                    <span className={cn(
                      "text-sm font-medium px-2 py-1 rounded-full",
                      widget.trend.includes('+') ? 'text-green-600 bg-green-50' : 'text-gray-600 bg-gray-50'
                    )}>
                      {widget.trend}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-1">
                      {widget.value}
                    </h3>
                    <p className="text-sm text-gray-500 font-medium mb-2">
                      {widget.title}
                    </p>
                    <p className="text-xs text-gray-400">
                      {widget.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-3 gap-8">
        {/* AI Suggestions */}
        <div className="col-span-2">
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Sparkles className="h-5 w-5 text-purple-500" />
                  <CardTitle>AI Recommendations</CardTitle>
                </div>
                <Button variant="ghost" size="sm">
                  <Filter className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {aiSuggestions.map((suggestion, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  <div className="flex items-start space-x-4">
                    <div className={cn(
                      "p-2 rounded-lg",
                      suggestion.type === 'opportunity' && "bg-green-100",
                      suggestion.type === 'risk' && "bg-red-100",
                      suggestion.type === 'insight' && "bg-blue-100"
                    )}>
                      <suggestion.icon className={cn(
                        "h-5 w-5",
                        suggestion.type === 'opportunity' && "text-green-600",
                        suggestion.type === 'risk' && "text-red-600",
                        suggestion.type === 'insight' && "text-blue-600"
                      )} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 mb-1">
                        {suggestion.title}
                      </h4>
                      <p className="text-sm text-gray-600 mb-3">
                        {suggestion.description}
                      </p>
                      <Button size="sm" variant="outline">
                        {suggestion.action}
                        <ArrowRight className="h-3 w-3 ml-2" />
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </CardContent>
          </Card>

          {/* Market Intelligence */}
          <Card className="border-0 shadow-sm mt-8">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Newspaper className="h-5 w-5 text-blue-500" />
                  <CardTitle>Market Intelligence</CardTitle>
                </div>
                <Button variant="ghost" size="sm">
                  View All
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {marketNews.map((news, index) => (
                  <div
                    key={index}
                    className="flex items-start space-x-4 p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
                  >
                    <div className={cn(
                      "w-1 h-12 rounded-full",
                      news.relevance === 'high' ? 'bg-red-400' : 'bg-gray-300'
                    )} />
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900 text-sm mb-1">
                        {news.title}
                      </h4>
                      <div className="flex items-center space-x-2 text-xs text-gray-500">
                        <span>{news.source}</span>
                        <span>•</span>
                        <span>{news.time}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div>
          {/* Today's Schedule */}
          <Card className="border-0 shadow-sm mb-8">
            <CardHeader className="pb-4">
              <div className="flex items-center space-x-2">
                <Calendar className="h-5 w-5 text-orange-500" />
                <CardTitle>Today's Schedule</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {upcomingTasks.map((task, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors"
                  >
                    <div className={cn(
                      "w-2 h-2 rounded-full",
                      task.status === 'completed' ? 'bg-green-500' : 'bg-blue-500'
                    )} />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">
                        {task.title}
                      </p>
                      <div className="flex items-center space-x-2 text-xs text-gray-500">
                        <Clock className="h-3 w-3" />
                        <span>{task.time}</span>
                        <span>•</span>
                        <span>{task.team}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="border-0 shadow-sm">
            <CardHeader className="pb-4">
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" className="justify-start">
                  <FileText className="h-4 w-4 mr-2" />
                  New PRD
                </Button>
                <Button variant="outline" className="justify-start">
                  <Users className="h-4 w-4 mr-2" />
                  Schedule Meeting
                </Button>
                <Button variant="outline" className="justify-start">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  View Metrics
                </Button>
                <Button variant="outline" className="justify-start">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Feedback
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  )

  // View components are imported from /components/product/

  return (
    <div className="flex h-screen bg-gray-50/50">
      {/* Sidebar Navigation */}
      <aside className="w-72 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-xl font-semibold text-gray-900">Product Hub</h1>
            <Button size="sm" className="h-8 w-8 p-0 bg-blue-500 hover:bg-blue-600">
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          
          {/* Smart Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Ask AI anything..."
              className="w-full pl-10 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <nav className="flex-1 p-4">
          {navigationItems.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                onClick={() => setSelectedView(item.id)}
                className={cn(
                  "w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 mb-1",
                  selectedView === item.id
                    ? "bg-blue-50 text-blue-600"
                    : "hover:bg-gray-50 text-gray-700"
                )}
              >
                <Icon className="h-5 w-5" />
                <span className="font-medium text-sm">{item.label}</span>
                {selectedView === item.id && (
                  <ChevronRight className="h-4 w-4 ml-auto" />
                )}
              </button>
            )
          })}
        </nav>

        {/* AI Assistant Trigger */}
        <div className="p-4 border-t border-gray-100">
          <Button
            onClick={() => setIsChatOpen(!isChatOpen)}
            className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white"
          >
            <Bot className="h-4 w-4 mr-2" />
            AI Assistant
          </Button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {/* Header */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              {selectedView === 'overview' ? 'Welcome back, Product Manager' :
               selectedView === 'objectives' ? 'Objectives & KRAs' :
               selectedView === 'discovery' ? 'Feature Discovery' :
               selectedView === 'roadmap' ? 'Product Roadmap' :
               selectedView === 'execution' ? 'Execution Tracker' :
               selectedView === 'analytics' ? 'Product Analytics' :
               selectedView === 'market' ? 'Market Intelligence' :
               'Team Management'}
            </h2>
            <p className="text-gray-600">
              {selectedView === 'overview' ? "Here's what's happening with your products today" :
               selectedView === 'objectives' ? 'Define and track your strategic objectives' :
               selectedView === 'discovery' ? 'Explore new features and opportunities' :
               selectedView === 'roadmap' ? 'Plan your product journey' :
               selectedView === 'execution' ? 'Monitor sprint progress and delivery' :
               selectedView === 'analytics' ? 'Analyze product performance metrics' :
               selectedView === 'market' ? 'Stay updated with market trends' :
               'Manage your product team'}
            </p>
          </div>

          {/* Dynamic Content */}
          {renderContent()}
        </div>
      </main>

      {/* AI Chat Assistant */}
      <AnimatePresence>
        {isChatOpen && (
          <motion.div
            initial={{ x: 400, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 400, opacity: 0 }}
            className="fixed right-0 top-0 h-full w-96 bg-white shadow-2xl border-l border-gray-200 z-50"
          >
            <div className="flex flex-col h-full">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl">
                      <Bot className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">AI Assistant</h3>
                      <p className="text-xs text-gray-500">Always here to help</p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsChatOpen(false)}
                  >
                    ✕
                  </Button>
                </div>
              </div>

              <div className="flex-1 p-6 overflow-auto">
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="p-2 bg-gray-100 rounded-lg">
                      <Bot className="h-4 w-4 text-gray-600" />
                    </div>
                    <div className="flex-1 bg-gray-50 rounded-xl p-4">
                      <p className="text-sm text-gray-700">
                        Hi! I can help you with PRD generation, feature analysis, market research, and more. What would you like to work on today?
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 border-t border-gray-200">
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    placeholder="Ask me anything..."
                    className="flex-1 px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <Button size="sm" className="bg-blue-500 hover:bg-blue-600">
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}