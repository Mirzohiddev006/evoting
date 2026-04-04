import { useQuery } from '@tanstack/react-query'
import { Mail, Calendar, CheckCircle2, Clock, Vote, ArrowUpRight } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, Skeleton } from '@/components/ui'
import { useAuthStore } from '@/store/authStore'
import { votesApi } from '@/api/votes.api'
import { pollsApi } from '@/api/polls.api'
import { formatDate, formatDateTime } from '@/lib/utils'
import { Link } from 'react-router-dom'

const STATUS_COLOR: Record<string, string> = {
  active: '#10b981',
  ended:  'var(--muted-foreground)',
  draft:  '#f59e0b',
  paused: '#f97316',
}

export default function ProfilePage() {
  const { user } = useAuthStore()

  const { data: votes, isLoading: votesLoading } = useQuery({
    queryKey: ['userVotes', user?.id],
    queryFn: () => votesApi.getUserVotes(user!.id),
    enabled: !!user,
  })

  const { data: polls } = useQuery({
    queryKey: ['polls'],
    queryFn: () => pollsApi.getPolls(),
  })

  const votedPolls = votes?.map(vote => {
    const poll   = polls?.find(p => p.id === vote.pollId)
    const option = poll?.options.find(o => o.id === vote.optionId)
    return { vote, poll, option }
  }).filter(v => v.poll) ?? []

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
      <h1
        className="text-xl font-bold mb-6 animate-fade-in-up"
        style={{ color: 'var(--foreground)' }}
      >
        My Profile
      </h1>

      {/* Profile card */}
      <Card className="mb-5 animate-fade-in-up">
        <CardContent className="p-6">
          <div className="flex items-start gap-5">
            {/* Avatar */}
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 text-2xl font-bold"
              style={{ background: 'var(--primary)/12', color: 'var(--primary)' }}
            >
              {user?.name.charAt(0).toUpperCase()}
            </div>

            <div className="flex-1 min-w-0">
              <h2 className="text-lg font-bold" style={{ color: 'var(--foreground)' }}>
                {user?.name}
              </h2>

              <div className="flex flex-wrap gap-x-5 gap-y-1.5 mt-2">
                <span
                  className="flex items-center gap-1.5 text-sm"
                  style={{ color: 'var(--muted-foreground)' }}
                >
                  <Mail className="w-3.5 h-3.5 shrink-0" />
                  {user?.email}
                </span>
                <span
                  className="flex items-center gap-1.5 text-sm"
                  style={{ color: 'var(--muted-foreground)' }}
                >
                  <Calendar className="w-3.5 h-3.5 shrink-0" />
                  Joined {user?.createdAt ? formatDate(user.createdAt) : '—'}
                </span>
              </div>

              <div className="flex flex-wrap gap-2 mt-3">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold border"
                  style={
                    user?.role === 'admin'
                      ? { background: 'rgba(168,85,247,0.10)', color: '#a855f7', borderColor: 'rgba(168,85,247,0.20)' }
                      : { background: 'rgba(59,130,246,0.10)', color: '#3b82f6', borderColor: 'rgba(59,130,246,0.20)' }
                  }
                >
                  {user?.role === 'admin' ? '🛡 Admin' : '👤 Member'}
                </span>
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold border"
                  style={{ background: 'rgba(16,185,129,0.10)', color: '#10b981', borderColor: 'rgba(16,185,129,0.20)' }}
                >
                  <CheckCircle2 className="w-3 h-3" />
                  {votedPolls.length} votes cast
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Voting history */}
      <Card className="animate-fade-in-up animate-delay-100">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Vote className="w-4.5 h-4.5" style={{ color: 'var(--primary)' }} />
            Voting History
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          {votesLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map(i => <Skeleton key={i} className="h-16 rounded-xl" />)}
            </div>
          ) : votedPolls.length === 0 ? (
            <div
              className="py-14 flex flex-col items-center gap-3 text-center rounded-xl"
              style={{ background: 'var(--surface)' }}
            >
              <Vote className="w-9 h-9" style={{ color: 'var(--muted-foreground)', opacity: 0.3 }} />
              <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
                No votes cast yet
              </p>
              <Link
                to="/dashboard"
                className="text-sm font-semibold transition-colors"
                style={{ color: 'var(--primary)' }}
              >
                Browse active polls →
              </Link>
            </div>
          ) : (
            <div className="space-y-2.5">
              {votedPolls.map(({ vote, poll, option }) => (
                <div
                  key={vote.id}
                  className="flex items-start gap-3.5 p-4 rounded-xl transition-all duration-150"
                  style={{
                    border: '1px solid var(--border)',
                    background: 'var(--card)',
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.borderColor = 'var(--primary)'
                    ;(e.currentTarget as HTMLElement).style.background = 'var(--accent)'
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'
                    ;(e.currentTarget as HTMLElement).style.background = 'var(--card)'
                  }}
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                    style={{ background: 'rgba(16,185,129,0.10)' }}
                  >
                    <CheckCircle2 className="w-4 h-4" style={{ color: '#10b981' }} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/results/${poll!.id}`}
                      className="font-medium text-sm flex items-center gap-1 group transition-colors"
                      style={{ color: 'var(--foreground)' }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'var(--primary)' }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'var(--foreground)' }}
                    >
                      <span className="truncate">{poll!.title}</span>
                      <ArrowUpRight className="w-3 h-3 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                    <p className="text-xs mt-0.5" style={{ color: 'var(--muted-foreground)' }}>
                      Voted for:{' '}
                      <span className="font-medium" style={{ color: 'var(--foreground)' }}>
                        {option?.text}
                      </span>
                    </p>
                    <p
                      className="text-xs flex items-center gap-1 mt-1"
                      style={{ color: 'var(--muted-foreground)' }}
                    >
                      <Clock className="w-3 h-3" />
                      {formatDateTime(vote.createdAt)}
                    </p>
                  </div>

                  <span
                    className="text-[11px] px-2 py-0.5 rounded-full border font-semibold shrink-0 self-start mt-0.5 capitalize"
                    style={{
                      color: STATUS_COLOR[poll!.status],
                      background: `${STATUS_COLOR[poll!.status]}14`,
                      borderColor: `${STATUS_COLOR[poll!.status]}30`,
                    }}
                  >
                    {poll!.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
