import { useParams, Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { ArrowLeft, Save } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { toast } from 'sonner'

const agentSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  slug: z.string().min(1, 'Slug is required').regex(/^[a-z0-9-]+$/, 'Use lowercase letters, numbers, and hyphens only'),
  description: z.string().optional(),
  systemPrompt: z.string().min(1, 'System prompt is required'),
})

type AgentFormData = z.infer<typeof agentSchema>

export function AgentBuilderPage() {
  const { agentId } = useParams()
  const isNew = agentId === 'new' || !agentId

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<AgentFormData>({
    resolver: zodResolver(agentSchema),
    defaultValues: {
      name: 'New Agent',
      slug: 'new-agent',
      description: '',
      systemPrompt: 'You are a helpful assistant that collects information from users in a friendly, conversational way.',
    },
  })

  const onSubmit = async (_data: AgentFormData) => {
    try {
      // TODO: Replace with actual API call
      await new Promise((r) => setTimeout(r, 500))
      toast.success(isNew ? 'Agent created' : 'Agent saved')
    } catch {
      toast.error('Failed to save agent')
    }
  }

  return (
    <div className="space-y-8 animate-in">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link to="/dashboard/agents">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            {isNew ? 'Create agent' : 'Edit agent'}
          </h1>
          <p className="text-muted-foreground">
            Configure your conversational form agent
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Left: Metadata */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Metadata</CardTitle>
                <CardDescription>
                  Basic information about your agent
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    placeholder="Lead Capture"
                    {...register('name')}
                    className={errors.name ? 'border-destructive' : ''}
                  />
                  {errors.name && (
                    <p className="text-sm text-destructive">{errors.name.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="slug">URL slug</Label>
                  <Input
                    id="slug"
                    placeholder="lead-capture"
                    {...register('slug')}
                    className={errors.slug ? 'border-destructive' : ''}
                  />
                  {errors.slug && (
                    <p className="text-sm text-destructive">{errors.slug.message}</p>
                  )}
                  <p className="text-xs text-muted-foreground">
                    Public URL: /chat/{'{slug}'}
                  </p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description (optional)</Label>
                  <Input
                    id="description"
                    placeholder="Collects lead information"
                    {...register('description')}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Persona & tone</CardTitle>
                <CardDescription>
                  System instructions for the AI
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Label htmlFor="systemPrompt">System prompt</Label>
                  <textarea
                    id="systemPrompt"
                    rows={6}
                    className="flex w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    {...register('systemPrompt')}
                  />
                  {errors.systemPrompt && (
                    <p className="text-sm text-destructive">{errors.systemPrompt.message}</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right: Preview */}
          <Card>
            <CardHeader>
              <CardTitle>Preview</CardTitle>
              <CardDescription>
                How your agent will appear to visitors
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg border border-border bg-muted/30 p-6">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-primary/20" />
                  <div>
                    <p className="font-medium">Agent</p>
                    <p className="text-sm text-muted-foreground">
                      Ready to help you
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <div className="rounded-lg bg-muted px-4 py-2 text-sm">
                    Hello! How can I help you today?
                  </div>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  Fields editor and preview mode coming soon
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex justify-end gap-4">
          <Button variant="outline" asChild>
            <Link to="/dashboard/agents">Cancel</Link>
          </Button>
          <Button type="submit" disabled={isSubmitting || !isDirty}>
            <Save className="mr-2 h-4 w-4" />
            {isSubmitting ? 'Saving...' : 'Save agent'}
          </Button>
        </div>
      </form>
    </div>
  )
}
