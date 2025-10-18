import { useState } from 'react'
import './App.css'
import { 
  BarChart3, 
  Users, 
  TrendingUp, 
  DollarSign, 
  Activity,
  Calendar,
  MessageSquare,
  Settings,
  Bell,
  Search,
  Menu,
  X,
  Star,
  Clock,
  CheckCircle2,
  AlertCircle
} from 'lucide-react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

const revenueData = [
  { month: 'Jan', revenue: 4200, expenses: 2400, profit: 1800 },
  { month: 'Feb', revenue: 5100, expenses: 2800, profit: 2300 },
  { month: 'Mar', revenue: 4800, expenses: 2600, profit: 2200 },
  { month: 'Apr', revenue: 6200, expenses: 3100, profit: 3100 },
  { month: 'May', revenue: 7100, expenses: 3400, profit: 3700 },
  { month: 'Jun', revenue: 8300, expenses: 3800, profit: 4500 },
]

const userActivityData = [
  { day: 'Mon', active: 420, inactive: 180 },
  { day: 'Tue', active: 380, inactive: 220 },
  { day: 'Wed', active: 450, inactive: 150 },
  { day: 'Thu', active: 490, inactive: 110 },
  { day: 'Fri', active: 520, inactive: 80 },
  { day: 'Sat', active: 340, inactive: 260 },
  { day: 'Sun', active: 280, inactive: 320 },
]

const categoryData = [
  { name: 'Technology', value: 35, color: '#3b82f6' },
  { name: 'Marketing', value: 25, color: '#8b5cf6' },
  { name: 'Operations', value: 20, color: '#10b981' },
  { name: 'Sales', value: 15, color: '#f59e0b' },
  { name: 'Other', value: 5, color: '#6b7280' },
]

const recentActivities = [
  { id: 1, user: 'Sarah Johnson', action: 'completed project milestone', time: '2 minutes ago', avatar: 'SJ', status: 'success' },
  { id: 2, user: 'Michael Chen', action: 'uploaded new design files', time: '15 minutes ago', avatar: 'MC', status: 'info' },
  { id: 3, user: 'Emma Davis', action: 'commented on task', time: '1 hour ago', avatar: 'ED', status: 'info' },
  { id: 4, user: 'James Wilson', action: 'resolved critical bug', time: '2 hours ago', avatar: 'JW', status: 'success' },
  { id: 5, user: 'Lisa Anderson', action: 'requested code review', time: '3 hours ago', avatar: 'LA', status: 'warning' },
]

const projectStats = [
  { name: 'Website Redesign', progress: 85, status: 'On Track', team: 5, deadline: '2 days' },
  { name: 'Mobile App Launch', progress: 60, status: 'At Risk', team: 8, deadline: '1 week' },
  { name: 'API Integration', progress: 95, status: 'On Track', team: 3, deadline: '1 day' },
  { name: 'Marketing Campaign', progress: 40, status: 'On Track', team: 6, deadline: '2 weeks' },
]

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="flex">
        <aside className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-slate-900 text-white min-h-screen transition-all duration-300 fixed left-0 top-0 z-40`}>
          <div className="p-4 flex items-center justify-between border-b border-slate-800">
            {sidebarOpen && <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Dashboard Pro</h1>}
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-white hover:bg-slate-800"
            >
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </Button>
          </div>
          
          <nav className="p-4 space-y-2">
            {[
              { icon: BarChart3, label: 'Overview', id: 'overview' },
              { icon: Users, label: 'Team', id: 'team' },
              { icon: Activity, label: 'Analytics', id: 'analytics' },
              { icon: Calendar, label: 'Schedule', id: 'schedule' },
              { icon: MessageSquare, label: 'Messages', id: 'messages' },
              { icon: Settings, label: 'Settings', id: 'settings' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                  activeTab === item.id 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/50' 
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <item.icon size={20} />
                {sidebarOpen && <span className="font-medium">{item.label}</span>}
              </button>
            ))}
          </nav>
        </aside>

        <main className={`flex-1 ${sidebarOpen ? 'ml-64' : 'ml-20'} transition-all duration-300`}>
          <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
            <div className="px-8 py-4 flex items-center justify-between">
              <div className="flex items-center gap-4 flex-1 max-w-2xl">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
                  <input
                    type="text"
                    placeholder="Search projects, tasks, or team members..."
                    className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" className="relative">
                  <Bell size={20} />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </Button>
                <Avatar>
                  <AvatarImage src="https://placehold.co/100x100/png" alt="User" />
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
              </div>
            </div>
          </header>

          <div className="p-8">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-slate-900 mb-2">Welcome back, John!</h2>
              <p className="text-slate-600">Here's what's happening with your projects today.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {[
                { icon: DollarSign, label: 'Total Revenue', value: '$45,231', change: '+20.1%', color: 'bg-green-500' },
                { icon: Users, label: 'Active Users', value: '2,845', change: '+15.3%', color: 'bg-blue-500' },
                { icon: TrendingUp, label: 'Growth Rate', value: '32.5%', change: '+8.2%', color: 'bg-purple-500' },
                { icon: Activity, label: 'Engagement', value: '89.2%', change: '+4.7%', color: 'bg-orange-500' },
              ].map((stat, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`${stat.color} p-3 rounded-lg`}>
                        <stat.icon className="text-white" size={24} />
                      </div>
                      <Badge variant="secondary" className="bg-green-100 text-green-700 hover:bg-green-100">
                        {stat.change}
                      </Badge>
                    </div>
                    <p className="text-sm text-slate-600 mb-1">{stat.label}</p>
                    <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
              <TabsList className="bg-white border border-slate-200">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="analytics">Analytics</TabsTrigger>
                <TabsTrigger value="team">Team</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Revenue Overview</CardTitle>
                      <CardDescription>Monthly revenue, expenses, and profit trends</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={revenueData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                          <XAxis dataKey="month" stroke="#64748b" />
                          <YAxis stroke="#64748b" />
                          <Tooltip 
                            contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }}
                          />
                          <Legend />
                          <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} />
                          <Line type="monotone" dataKey="expenses" stroke="#ef4444" strokeWidth={2} dot={{ r: 4 }} />
                          <Line type="monotone" dataKey="profit" stroke="#10b981" strokeWidth={2} dot={{ r: 4 }} />
                        </LineChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>User Activity</CardTitle>
                      <CardDescription>Active vs inactive users this week</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={userActivityData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                          <XAxis dataKey="day" stroke="#64748b" />
                          <YAxis stroke="#64748b" />
                          <Tooltip 
                            contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }}
                          />
                          <Legend />
                          <Bar dataKey="active" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                          <Bar dataKey="inactive" fill="#94a3b8" radius={[8, 8, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <Card className="lg:col-span-2">
                    <CardHeader>
                      <CardTitle>Active Projects</CardTitle>
                      <CardDescription>Track progress of ongoing projects</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {projectStats.map((project, index) => (
                        <div key={index} className="p-4 border border-slate-200 rounded-lg hover:border-blue-300 transition-colors">
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <h4 className="font-semibold text-slate-900">{project.name}</h4>
                              <Badge variant={project.status === 'At Risk' ? 'destructive' : 'secondary'}>
                                {project.status}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-4 text-sm text-slate-600">
                              <span className="flex items-center gap-1">
                                <Users size={16} />
                                {project.team}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock size={16} />
                                {project.deadline}
                              </span>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-slate-600">Progress</span>
                              <span className="font-semibold text-slate-900">{project.progress}%</span>
                            </div>
                            <Progress value={project.progress} className="h-2" />
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Recent Activity</CardTitle>
                      <CardDescription>Latest team updates</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {recentActivities.map((activity) => (
                        <div key={activity.id} className="flex items-start gap-3">
                          <Avatar className="h-9 w-9">
                            <AvatarFallback className="bg-blue-100 text-blue-700 text-xs">
                              {activity.avatar}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm">
                              <span className="font-semibold text-slate-900">{activity.user}</span>
                              <span className="text-slate-600"> {activity.action}</span>
                            </p>
                            <p className="text-xs text-slate-500 mt-1">{activity.time}</p>
                          </div>
                          {activity.status === 'success' && <CheckCircle2 size={16} className="text-green-500 mt-1" />}
                          {activity.status === 'warning' && <AlertCircle size={16} className="text-orange-500 mt-1" />}
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="analytics" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Budget Distribution</CardTitle>
                      <CardDescription>Spending by department</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                          <Pie
                            data={categoryData}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                            outerRadius={100}
                            fill="#8884d8"
                            dataKey="value"
                          >
                            {categoryData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Performance Metrics</CardTitle>
                      <CardDescription>Key performance indicators</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {[
                        { label: 'Customer Satisfaction', value: 92, color: 'bg-green-500' },
                        { label: 'Project Completion Rate', value: 87, color: 'bg-blue-500' },
                        { label: 'Team Productivity', value: 78, color: 'bg-purple-500' },
                        { label: 'Code Quality Score', value: 95, color: 'bg-orange-500' },
                      ].map((metric, index) => (
                        <div key={index} className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-slate-700">{metric.label}</span>
                            <span className="text-sm font-bold text-slate-900">{metric.value}%</span>
                          </div>
                          <Progress value={metric.value} className="h-2" />
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Quarterly Comparison</CardTitle>
                    <CardDescription>Revenue comparison across quarters</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={revenueData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                        <XAxis dataKey="month" stroke="#64748b" />
                        <YAxis stroke="#64748b" />
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }}
                        />
                        <Legend />
                        <Bar dataKey="revenue" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                        <Bar dataKey="profit" fill="#10b981" radius={[8, 8, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="team" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                    { name: 'Sarah Johnson', role: 'Product Manager', avatar: 'SJ', status: 'online', projects: 8, rating: 4.9 },
                    { name: 'Michael Chen', role: 'Lead Developer', avatar: 'MC', status: 'online', projects: 12, rating: 4.8 },
                    { name: 'Emma Davis', role: 'UX Designer', avatar: 'ED', status: 'away', projects: 6, rating: 5.0 },
                    { name: 'James Wilson', role: 'Backend Engineer', avatar: 'JW', status: 'online', projects: 10, rating: 4.7 },
                    { name: 'Lisa Anderson', role: 'Frontend Developer', avatar: 'LA', status: 'offline', projects: 7, rating: 4.9 },
                    { name: 'David Brown', role: 'DevOps Engineer', avatar: 'DB', status: 'online', projects: 5, rating: 4.8 },
                  ].map((member, index) => (
                    <Card key={index} className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <Avatar className="h-16 w-16">
                            <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-500 text-white text-lg">
                              {member.avatar}
                            </AvatarFallback>
                          </Avatar>
                          <div className={`h-3 w-3 rounded-full ${
                            member.status === 'online' ? 'bg-green-500' : 
                            member.status === 'away' ? 'bg-yellow-500' : 'bg-slate-300'
                          }`}></div>
                        </div>
                        <h3 className="font-semibold text-slate-900 mb-1">{member.name}</h3>
                        <p className="text-sm text-slate-600 mb-4">{member.role}</p>
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-1">
                            <Star size={16} className="text-yellow-500 fill-yellow-500" />
                            <span className="font-semibold">{member.rating}</span>
                          </div>
                          <span className="text-slate-600">{member.projects} projects</span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  )
}

export default App
