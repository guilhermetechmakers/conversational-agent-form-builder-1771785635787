import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Download, Send } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const mockSession = {
  id: '1',
  agentName: 'Lead Capture',
  status: 'completed' as const,
  createdAt: '2024-01-15 14:32',
  extractedFields: {
    email: 'john@example.com',
    name: 'John Doe',
    company: 'Acme Inc',
  },
  messages: [
    { id: '1', role: 'assistant' as const, content: 'Hello! How can I help you today?', timestamp: '14:30' },
    { id: '2', role: 'user' as const, content: 'I\'d like to get a demo', timestamp: '14:31' },
    { id: '3', role: 'assistant' as const, content: 'Sure! I\'d be happy to help. What\'s your email?', timestamp: '14:31' },
    { id: '4', role: 'user' as const, content: 'john@example.com', timestamp: '14:32' },
  ],
}

export function SessionDetailsPage() {
  const { sessionId } = useParams()

  return (
    <div className="space-y-8 animate-in">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link to="/dashboard/sessions">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Session details</h1>
          <p className="text-muted-foreground">
            {mockSession.agentName} • {sessionId}
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Transcript */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Transcript</CardTitle>
            <CardDescription>Conversation history</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockSession.messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg px-4 py-2 ${
                      msg.role === 'user'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted'
                    }`}
                  >
                    <p className="text-sm">{msg.content}</p>
                    <p className="mt-1 text-xs opacity-70">{msg.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Structured data */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Extracted data</CardTitle>
                <CardDescription>Structured fields</CardDescription>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <dl className="space-y-4">
              {Object.entries(mockSession.extractedFields).map(([key, value]) => (
                <div key={key}>
                  <dt className="text-sm font-medium text-muted-foreground capitalize">
                    {key}
                  </dt>
                  <dd className="mt-1 text-sm">{String(value)}</dd>
                </div>
              ))}
            </dl>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
