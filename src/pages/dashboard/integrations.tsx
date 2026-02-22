import { Webhook, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const integrations = [
  { name: 'Webhooks', description: 'Send session data to any URL', icon: Webhook, status: 'available' },
  { name: 'Zapier', description: 'Connect to 5000+ apps', icon: Zap, status: 'coming_soon' },
]

export function IntegrationsPage() {
  return (
    <div className="space-y-8 animate-in">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Integrations</h1>
        <p className="text-muted-foreground">
          Connect your agents to external tools and CRMs
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {integrations.map(({ name, description, icon: Icon, status }) => (
          <Card key={name}>
            <CardHeader className="flex flex-row items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-primary/10 p-2">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-lg">{name}</CardTitle>
                  <CardDescription>{description}</CardDescription>
                </div>
              </div>
              <span
                className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                  status === 'available'
                    ? 'bg-accent/20 text-accent'
                    : 'bg-muted text-muted-foreground'
                }`}
              >
                {status === 'available' ? 'Available' : 'Coming soon'}
              </span>
            </CardHeader>
            <CardContent>
              <Button
                variant="outline"
                className="w-full"
                disabled={status === 'coming_soon'}
              >
                {status === 'available' ? 'Configure' : 'Coming soon'}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Webhook configuration</CardTitle>
          <CardDescription>
            Add webhook URLs to receive session data on completion
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border border-dashed border-border p-8 text-center">
            <p className="text-sm text-muted-foreground">
              Webhook editor and delivery logs coming soon
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
