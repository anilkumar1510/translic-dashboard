'use client'

import { motion } from 'framer-motion'
import { Users, Award, Calendar, Activity, Star, TrendingUp, MessageSquare, Target, Clock, CheckCircle2, AlertCircle, BarChart3 } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export function TeamView() {
  const teamMembers = [
    {
      id: 1,
      name: 'Sarah Chen',
      role: 'Senior Product Manager',
      avatar: '👩‍💼',
      status: 'active',
      currentFocus: 'Q1 Roadmap Planning',
      workload: 85,
      performance: 94,
      projects: 4,
      deliveredFeatures: 12,
      velocity: 42,
      skills: ['Strategy', 'Analytics', 'User Research'],
      achievements: ['Q4 MVP Launch', 'Best PM Award'],
      nextReview: 'Feb 15, 2024'
    },
    {
      id: 2,
      name: 'Michael Rodriguez',
      role: 'Product Manager',
      avatar: '👨‍💻',
      status: 'active',
      currentFocus: 'Mobile App Redesign',
      workload: 72,
      performance: 88,
      projects: 3,
      deliveredFeatures: 8,
      velocity: 35,
      skills: ['Mobile', 'UX Design', 'Agile'],
      achievements: ['Shipped v2.0', 'Customer Champion'],
      nextReview: 'Mar 1, 2024'
    },
    {
      id: 3,
      name: 'Emily Watson',
      role: 'Associate Product Manager',
      avatar: '👩‍💻',
      status: 'active',
      currentFocus: 'User Onboarding Flow',
      workload: 68,
      performance: 82,
      projects: 2,
      deliveredFeatures: 5,
      velocity: 28,
      skills: ['Data Analysis', 'A/B Testing', 'SQL'],
      achievements: ['Rising Star', 'Hack Week Winner'],
      nextReview: 'Feb 20, 2024'
    },
    {
      id: 4,
      name: 'David Kim',
      role: 'Technical Product Manager',
      avatar: '🧑‍💼',
      status: 'busy',
      currentFocus: 'API v3 Architecture',
      workload: 92,
      performance: 91,
      projects: 5,
      deliveredFeatures: 15,
      velocity: 48,
      skills: ['API Design', 'Backend', 'Security'],
      achievements: ['Patent Filed', 'Tech Excellence'],
      nextReview: 'Mar 10, 2024'
    },
    {
      id: 5,
      name: 'Lisa Thompson',
      role: 'Growth Product Manager',
      avatar: '👩‍🔬',
      status: 'active',
      currentFocus: 'Conversion Optimization',
      workload: 78,
      performance: 87,
      projects: 3,
      deliveredFeatures: 10,
      velocity: 38,
      skills: ['Growth', 'Marketing', 'Analytics'],
      achievements: ['30% Growth Q4', 'Innovation Award'],
      nextReview: 'Feb 28, 2024'
    }
  ]

  const teamMetrics = [
    { label: 'Team Velocity', value: '191', change: '+12%', icon: TrendingUp, color: 'blue' },
    { label: 'Features Shipped', value: '50', change: '+23%', icon: CheckCircle2, color: 'green' },
    { label: 'Avg Performance', value: '88.4%', change: '+3.2%', icon: Star, color: 'yellow' },
    { label: 'Team Health', value: '8.7/10', change: '+0.5', icon: Activity, color: 'purple' }
  ]

  const upcomingReviews = [
    { name: 'Sarah Chen', date: 'Feb 15', type: 'Annual Review' },
    { name: 'Emily Watson', date: 'Feb 20', type: '90-Day Review' },
    { name: 'Lisa Thompson', date: 'Feb 28', type: 'Quarterly Check-in' }
  ]

  const teamProjects = [
    {
      name: 'AI Integration Phase 1',
      lead: 'Sarah Chen',
      status: 'on-track',
      progress: 65,
      team: ['Michael', 'David'],
      deadline: 'Mar 31'
    },
    {
      name: 'Mobile Experience Redesign',
      lead: 'Michael Rodriguez',
      status: 'at-risk',
      progress: 40,
      team: ['Emily'],
      deadline: 'Apr 15'
    },
    {
      name: 'Growth Experiments Q1',
      lead: 'Lisa Thompson',
      status: 'on-track',
      progress: 55,
      team: ['Emily', 'Sarah'],
      deadline: 'Mar 15'
    }
  ]

  const skillsMatrix = [
    { skill: 'User Research', coverage: 80, experts: 4 },
    { skill: 'Data Analysis', coverage: 100, experts: 5 },
    { skill: 'Technical Architecture', coverage: 60, experts: 2 },
    { skill: 'Growth Marketing', coverage: 40, experts: 2 },
    { skill: 'Mobile Development', coverage: 60, experts: 2 }
  ]

  return (
    <div className="space-y-6">
      {/* Team Overview Metrics */}
      <div className="grid grid-cols-4 gap-4">
        {teamMetrics.map((metric, index) => {
          const Icon = metric.icon
          return (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="border-0 shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <div className={`p-2 rounded-lg bg-${metric.color}-50`}>
                      <Icon className={`h-5 w-5 text-${metric.color}-500`} />
                    </div>
                    <span className="text-sm text-green-600 font-medium">{metric.change}</span>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">{metric.value}</p>
                  <p className="text-sm text-gray-500 mt-1">{metric.label}</p>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>

      {/* Team Members Grid */}
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Users className="h-5 w-5 text-blue-500" />
              <CardTitle>Product Team</CardTitle>
            </div>
            <Button size="sm" variant="outline">Add Member</Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className="p-4 border rounded-xl hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="text-3xl">{member.avatar}</div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{member.name}</h4>
                      <p className="text-sm text-gray-600">{member.role}</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className={`w-2 h-2 rounded-full ${
                          member.status === 'active' ? 'bg-green-500' : 'bg-yellow-500'
                        }`} />
                        <span className="text-xs text-gray-500">
                          {member.status === 'active' ? 'Available' : 'Busy'}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-gray-900">{member.performance}%</div>
                    <p className="text-xs text-gray-500">Performance</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {/* Current Focus */}
                  <div className="p-2 bg-blue-50 rounded-lg">
                    <p className="text-xs text-gray-600 mb-1">Current Focus</p>
                    <p className="text-sm font-medium text-gray-900">{member.currentFocus}</p>
                  </div>

                  {/* Metrics */}
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div>
                      <p className="text-lg font-semibold text-gray-900">{member.projects}</p>
                      <p className="text-xs text-gray-500">Projects</p>
                    </div>
                    <div>
                      <p className="text-lg font-semibold text-gray-900">{member.deliveredFeatures}</p>
                      <p className="text-xs text-gray-500">Features</p>
                    </div>
                    <div>
                      <p className="text-lg font-semibold text-gray-900">{member.velocity}</p>
                      <p className="text-xs text-gray-500">Velocity</p>
                    </div>
                  </div>

                  {/* Workload Bar */}
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-gray-600">Workload</span>
                      <span className={`font-medium ${
                        member.workload > 85 ? 'text-red-600' : 
                        member.workload > 70 ? 'text-yellow-600' : 
                        'text-green-600'
                      }`}>{member.workload}%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-200 rounded-full">
                      <div 
                        className={`h-2 rounded-full ${
                          member.workload > 85 ? 'bg-red-500' : 
                          member.workload > 70 ? 'bg-yellow-500' : 
                          'bg-green-500'
                        }`}
                        style={{ width: `${member.workload}%` }}
                      />
                    </div>
                  </div>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-1">
                    {member.skills.map((skill, i) => (
                      <span key={i} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* Achievements */}
                  <div className="flex items-center space-x-2">
                    {member.achievements.slice(0, 2).map((achievement, i) => (
                      <div key={i} className="flex items-center space-x-1">
                        <Award className="h-3 w-3 text-yellow-500" />
                        <span className="text-xs text-gray-600">{achievement}</span>
                      </div>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between pt-3 border-t">
                    <span className="text-xs text-gray-500">Review: {member.nextReview}</span>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="ghost" className="h-7 px-2">
                        <MessageSquare className="h-3 w-3" />
                      </Button>
                      <Button size="sm" variant="ghost" className="h-7 px-2">
                        <Calendar className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-3 gap-6">
        {/* Team Projects */}
        <Card className="border-0 shadow-sm col-span-2">
          <CardHeader>
            <div className="flex items-center space-x-2">
              <Target className="h-5 w-5 text-purple-500" />
              <CardTitle>Active Projects</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {teamProjects.map((project, index) => (
                <div key={index} className="p-4 border rounded-xl">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h4 className="font-semibold text-gray-900">{project.name}</h4>
                      <p className="text-sm text-gray-600">Lead: {project.lead}</p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      project.status === 'on-track' ? 'bg-green-100 text-green-700' :
                      'bg-yellow-100 text-yellow-700'
                    }`}>
                      {project.status === 'on-track' ? 'On Track' : 'At Risk'}
                    </span>
                  </div>
                  <div className="mb-3">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-gray-600">Progress</span>
                      <span className="font-medium">{project.progress}%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-200 rounded-full">
                      <div 
                        className="h-2 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full"
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-2">
                      <Users className="h-3 w-3 text-gray-500" />
                      <span className="text-gray-600">{project.team.join(', ')}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-3 w-3 text-gray-500" />
                      <span className="text-gray-600">{project.deadline}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Skills Coverage */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Skills Coverage</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {skillsMatrix.map((skill, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-gray-700">{skill.skill}</span>
                      <span className="text-xs text-gray-500">{skill.experts} experts</span>
                    </div>
                    <div className="w-full h-2 bg-gray-200 rounded-full">
                      <div 
                        className={`h-2 rounded-full ${
                          skill.coverage >= 80 ? 'bg-green-500' :
                          skill.coverage >= 60 ? 'bg-yellow-500' :
                          'bg-red-500'
                        }`}
                        style={{ width: `${skill.coverage}%` }}
                      />
                    </div>
                    {skill.coverage < 60 && (
                      <p className="text-xs text-red-600 mt-1">⚠️ Gap identified</p>
                    )}
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4" size="sm">
                View Skills Matrix
              </Button>
            </CardContent>
          </Card>

          {/* Upcoming Reviews */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <div className="flex items-center space-x-2">
                <Calendar className="h-5 w-5 text-orange-500" />
                <CardTitle className="text-base">Upcoming Reviews</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {upcomingReviews.map((review, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{review.name}</p>
                      <p className="text-xs text-gray-600">{review.type}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">{review.date}</p>
                      <Button size="sm" variant="ghost" className="h-6 text-xs px-2 mt-1">
                        Prepare
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Team Actions */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Team Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start" size="sm">
                  <Award className="h-4 w-4 mr-2" />
                  Recognition Board
                </Button>
                <Button variant="outline" className="w-full justify-start" size="sm">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Performance Reports
                </Button>
                <Button variant="outline" className="w-full justify-start" size="sm">
                  <Users className="h-4 w-4 mr-2" />
                  Team Planning
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}