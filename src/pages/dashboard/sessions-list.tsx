import { Link } from 'react-router-dom'
import { Search, Filter, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader } from '@/components/ui/card'

const mockSessions = [
  { id: '1', agentName: 'Lead Capture', status: 'completed', createdAt: '2024-01-15 14:32', email: 'john@example.com' },
  { id: '2', agentName: 'Lead Capture', status: 'completed', createdAt: '2024-01-15 12:18', email: 'jane@example.com' },
  { id: '3', agentName: 'Demo Request', status: 'in_progress', createdAt: '2024-01-15 11:05', email: '-' },
]

export function SessionsListPage() {
  return (
    <div className="space-y-8 animate-in">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Sessions</h1>
        <p className="text-muted-foreground">
          View and manage conversation sessions
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search sessions..."
                className="pl-9"
              />
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Filter className="mr-2 h-4 w-4" />
                Filter
              </Button>
              <Button variant="outline" size="sm">
                <Download className="mr-2 h-4 w-4" />
                Export
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="pb-4 text-left text-sm font-medium text-muted-foreground">Agent</th>
                  <th className="pb-4 text-left text-sm font-medium text-muted-foreground">Status</th>
                  <th className="pb-4 text-left text-sm font-medium text-muted-foreground">Contact</th>
                  <th className="pb-4 text-left text-sm font-medium text-muted-foreground">Date</th>
                  <th className="pb-4 text-right text-sm font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {mockSessions.map((session) => (
                  <tr
                    key={session.id}
                    className="border-b border-border transition-colors hover:bg-muted/50"
                  >
                    <td className="py-4">
                      <Link
                        to={`/dashboard/sessions/${session.id}`}
                        className="font-medium hover:underline"
                      >
                        {session.agentName}
                      </Link>
                    </td>
                    <td className="py-4">
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                          session.status === 'completed'
                            ? 'bg-accent/20 text-accent'
                            : 'bg-muted text-muted-foreground'
                        }`}
                      >
                        {session.status}
                      </span>
                    </td>
                    <td className="py-4 text-sm text-muted-foreground">{session.email}</td>
                    <td className="py-4 text-sm text-muted-foreground">{session.createdAt}</td>
                    <td className="py-4 text-right">
                      <Button variant="ghost" size="sm" asChild>
                        <Link to={`/dashboard/sessions/${session.id}`}>View</Link>
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {mockSessions.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16">
              <p className="text-muted-foreground">No sessions yet</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Sessions will appear here when visitors use your agents
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
