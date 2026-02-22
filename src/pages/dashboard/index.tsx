import { Link } from 'react-router-dom'
import { Bot, MessageSquare, Zap, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const mockStats = [
  { label: 'Active agents', value: 3, icon: Bot, trend: '+1' },
  { label: 'Sessions this month', value: 127, icon: MessageSquare, trend: '+24%' },
  { label: 'LLM tokens used', value: '12.4k', icon: Zap, trend: '-5%' },
]

const mockChartData = [
  { name: 'Mon', sessions: 12 },
  { name: 'Tue', sessions: 19 },
  { name: 'Wed', sessions: 15 },
  { name: 'Thu', sessions: 22 },
  { name: 'Fri', sessions: 18 },
  { name: 'Sat', sessions: 8 },
  { name: 'Sun', sessions: 14 },
]

const mockAgents = [
  { id: '1', name: 'Lead Capture', sessions: 45, status: 'published' },
  { id: '2', name: 'Demo Request', sessions: 32, status: 'published' },
  { id: '3', name: 'Support Survey', sessions: 0, status: 'draft' },
]

export function DashboardPage() {
  return (
    <div className="space-y-8 animate-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">
            Overview of your agents and sessions
          </p>
        </div>
        <Button asChild>
          <Link to="/dashboard/agents/new">
            <Plus className="mr-2 h-4 w-4" />
            Create agent
          </Link>
        </Button>
      </div>

      {/* Stats cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {mockStats.map(({ label, value, icon: Icon, trend }) => (
          <Card key={label} className="overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {label}
              </CardTitle>
              <div className="rounded-lg bg-primary/10 p-2">
                <Icon className="h-5 w-5 text-primary" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{value}</div>
              <p className="text-xs text-accent">{trend} from last period</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Usage chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Sessions over time</CardTitle>
            <CardDescription>Last 7 days</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockChartData}>
                  <defs>
                    <linearGradient id="fillSessions" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="rgb(var(--primary))" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="rgb(var(--primary))" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="name" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="sessions"
                    stroke="rgb(var(--primary))"
                    fill="url(#fillSessions)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Agents list */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Your agents</CardTitle>
              <CardDescription>Recent activity</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/dashboard/agents">View all</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockAgents.map((agent) => (
                <Link
                  key={agent.id}
                  to={`/dashboard/agents/${agent.id}/edit`}
                  className="flex items-center justify-between rounded-lg border border-border p-3 transition-colors hover:bg-muted/50"
                >
                  <div>
                    <p className="font-medium">{agent.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {agent.sessions} sessions
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                      agent.status === 'published'
                        ? 'bg-accent/20 text-accent'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {agent.status}
                  </span>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
