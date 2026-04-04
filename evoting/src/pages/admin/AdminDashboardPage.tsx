import { useQuery } from '@tanstack/react-query'
import { BarChart2, Users, Vote, Activity, TrendingUp, Plus, Clock } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle, Button, Skeleton } from '@/components/ui'
import { MetricCard } from '@/components/shared/MetricCard'
import { usersApi } from '@/api/users.api'
import { formatDateTime } from '@/lib/utils'
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, CartesianGrid, Tooltip } from 'recharts'

const activityIcon: Record<string, string> = {
  vote: '🗳',
  poll_created: '📋',
  user_registered: '👤',
}

const trendData = [
  { day: 'Mon', votes: 120 },
  { day: 'Tue', votes: 245 },
  { day: 'Wed', votes: 189 },
  { day: 'Thu', votes: 312 },
  { day: 'Fri', votes: 278 },
  { day: 'Sat', votes: 198 },
  { day: 'Sun', votes: 156 },
]

const TOOLTIP_STYLE = {
  background: 'var(--card)',
  border: '1px solid var(--border)',
  borderRadius: '12px',
  fontSize: 12,
  color: 'var(--foreground)',
  boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
}

const quickActions = [
  { to: '/admin/polls',  label: 'Manage Polls',  desc: 'Create, edit, delete polls',   icon: Vote,     iconColor: 'var(--primary)',  iconBg: 'var(--primary)/10' },
  { to: '/admin/users',  label: 'Manage Users',  desc: 'View users & control roles',   icon: Users,    iconColor: '#a855f7',          iconBg: 'rgba(168,85,247,0.10)' },
  { to: '/admin/stats',  label: 'Statistics',    desc: 'Detailed analytics & reports', icon: BarChart2, iconColor: '#10b981',          iconBg: 'rgba(16,185,129,0.10)' },
]

export default function AdminDashboardPage() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ['adminStats'],
    queryFn: usersApi.getAdminStats,
    refetchInterval: 30_000,
  })

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-7 animate-fade-in-up">
        <div>
          <h1 className="text-xl font-bold" style={{ color: 'var(--foreground)' }}>
            Admin Dashboard
          </h1>
          <p className="text-sm mt-0.5" style={{ color: 'var(--muted-foreground)' }}>
            Monitor and manage your voting system
          </p>
        </div>
        <Link to="/admin/polls/create">
          <Button className="gap-2">
            <Plus className="w-4 h-4" />
            New Poll
          </Button>
        </Link>
      </div>

      {/* Metric cards */}
      {isLoading ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-28 rounded-2xl" />)}
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="animate-fade-in-up animate-delay-50">
            <MetricCard
              title="Total Polls" value={stats?.totalPolls ?? 0} icon={Vote} color="blue"
              description="All time" trend={{ value: 12, label: 'this month' }}
            />
          </div>
          <div className="animate-fade-in-up animate-delay-100">
            <MetricCard
              title="Active Polls" value={stats?.activePolls ?? 0} icon={Activity} color="green"
              description="Currently running"
            />
          </div>
          <div className="animate-fade-in-up animate-delay-150">
            <MetricCard
              title="Total Users" value={stats?.totalUsers ?? 0} icon={Users} color="purple"
              description="Registered" trend={{ value: 8, label: 'this week' }}
            />
          </div>
          <div className="animate-fade-in-up animate-delay-200">
            <MetricCard
              title="Total Votes" value={stats?.totalVotes ?? 0} icon={TrendingUp} color="amber"
              description="Across all polls"
            />
          </div>
        </div>
      )}

      {/* Charts + Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-5">
        {/* Area chart */}
        <Card className="lg:col-span-2 animate-fade-in-up animate-delay-100">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart2 className="w-4 h-4" style={{ color: 'var(--primary)' }} />
              Vote Activity — Last 7 Days
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-2">
            <ResponsiveContainer width="100%" height={210}>
              <AreaChart data={trendData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="voteGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="var(--primary)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis
                  dataKey="day"
                  tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip contentStyle={TOOLTIP_STYLE} cursor={{ stroke: 'var(--border)', strokeWidth: 1 }} />
                <Area
                  type="monotone"
                  dataKey="votes"
                  stroke="var(--primary)"
                  fill="url(#voteGrad)"
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4, fill: 'var(--primary)', stroke: 'var(--card)', strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Activity feed */}
        <Card className="animate-fade-in-up animate-delay-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-4 h-4" style={{ color: 'var(--primary)' }} />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 pt-2">
            {stats?.recentActivity.map((item, i) => (
              <div
                key={item.id}
                className="flex items-start gap-3 pb-3 animate-fade-in-up"
                style={{
                  borderBottom: i < (stats.recentActivity.length - 1) ? '1px solid var(--border)' : 'none',
                  animationDelay: `${i * 60 + 200}ms`,
                  opacity: 0,
                }}
              >
                <span className="text-base shrink-0 leading-none mt-0.5">
                  {activityIcon[item.type]}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs leading-snug" style={{ color: 'var(--foreground)' }}>
                    {item.description}
                  </p>
                  <p className="text-[11px] mt-0.5" style={{ color: 'var(--muted-foreground)' }}>
                    {formatDateTime(item.timestamp)}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 animate-fade-in-up animate-delay-300">
        {quickActions.map(item => (
          <Link key={item.to} to={item.to}>
            <Card
              className="transition-all duration-200 cursor-pointer hover:-translate-y-0.5"
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--primary)'
                ;(e.currentTarget as HTMLElement).style.boxShadow = 'var(--shadow-md)'
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'
                ;(e.currentTarget as HTMLElement).style.boxShadow = 'var(--shadow-sm)'
              }}
            >
              <CardContent className="p-4 flex items-center gap-3.5">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: item.iconBg }}
                >
                  <item.icon className="w-5 h-5" style={{ color: item.iconColor }} />
                </div>
                <div>
                  <p className="font-semibold text-sm" style={{ color: 'var(--foreground)' }}>
                    {item.label}
                  </p>
                  <p className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
                    {item.desc}
                  </p>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
