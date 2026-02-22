import { Link } from 'react-router-dom'
import { Plus, Bot, MoreHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

const mockAgents = [
  { id: '1', name: 'Lead Capture', slug: 'lead-capture', sessions: 45, status: 'published', updatedAt: '2024-01-15' },
  { id: '2', name: 'Demo Request', slug: 'demo-request', sessions: 32, status: 'published', updatedAt: '2024-01-14' },
  { id: '3', name: 'Support Survey', slug: 'support-survey', sessions: 0, status: 'draft', updatedAt: '2024-01-13' },
]

export function AgentsListPage() {
  return (
    <div className="space-y-8 animate-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Agents</h1>
          <p className="text-muted-foreground">
            Create and manage your conversational agents
          </p>
        </div>
        <Button asChild>
          <Link to="/dashboard/agents/new">
            <Plus className="mr-2 h-4 w-4" />
            Create agent
          </Link>
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {mockAgents.map((agent) => (
          <Card key={agent.id} className="group">
            <CardHeader className="flex flex-row items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-primary/10 p-2">
                  <Bot className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-lg">{agent.name}</CardTitle>
                  <CardDescription>/{agent.slug}</CardDescription>
                </div>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem asChild>
                    <Link to={`/dashboard/agents/${agent.id}/edit`}>Edit</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to={`/chat/${agent.slug}`} target="_blank">
                      Preview
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-destructive">
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  {agent.sessions} sessions
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                    agent.status === 'published'
                      ? 'bg-accent/20 text-accent'
                      : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {agent.status}
                </span>
              </div>
              <Button variant="outline" className="mt-4 w-full" asChild>
                <Link to={`/dashboard/agents/${agent.id}/edit`}>Edit agent</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {mockAgents.length === 0 && (
        <Card className="flex flex-col items-center justify-center py-16">
          <Bot className="h-12 w-12 text-muted-foreground mb-4" />
          <CardTitle>No agents yet</CardTitle>
          <CardDescription className="mt-2 text-center">
            Create your first conversational agent to start collecting leads
          </CardDescription>
          <Button size="lg" className="mt-6" asChild>
            <Link to="/dashboard/agents/new">Create agent</Link>
          </Button>
        </Card>
      )}
    </div>
  )
}
