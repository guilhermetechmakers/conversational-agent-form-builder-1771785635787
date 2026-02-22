import { Link } from 'react-router-dom'
import { Bot, MessageSquare, Zap, BarChart3 } from 'lucide-react'
import { Button } from '@/components/ui/button'

const features = [
  {
    icon: MessageSquare,
    title: 'Conversational Forms',
    description:
      'Replace static forms with engaging chat experiences that collect structured data through natural dialogue.',
  },
  {
    icon: Bot,
    title: 'AI-Powered Agents',
    description:
      'Define persona, tone, and context. Agents extract validated fields with confidence scoring.',
  },
  {
    icon: Zap,
    title: 'Instant Integration',
    description:
      'Webhooks, CSV/JSON export, and prebuilt connectors for HubSpot, Salesforce, and Zapier.',
  },
  {
    icon: BarChart3,
    title: 'Higher Conversion',
    description:
      'Conversational UX increases engagement and lead quality compared to traditional forms.',
  },
]

export function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Animated gradient hero background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
        <div className="absolute -top-1/2 -right-1/2 h-full w-full rounded-full bg-primary/10 blur-3xl animate-pulse" />
        <div className="absolute -bottom-1/2 -left-1/2 h-full w-full rounded-full bg-accent/10 blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <span className="font-semibold text-foreground">Agent Builder</span>
          <nav className="flex items-center gap-4">
            <Link
              to="/login"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Log in
            </Link>
            <Button asChild>
              <Link to="/signup">Get started</Link>
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl animate-in-up">
            Conversational forms that{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              convert
            </span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto animate-in-up" style={{ animationDelay: '0.1s' }}>
            Create AI-powered agents that collect structured data through natural dialogue. 
            Share a link, embed anywhere. Higher engagement, better leads.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row animate-in-up" style={{ animationDelay: '0.2s' }}>
            <Button size="lg" asChild>
              <Link to="/signup">Start building free</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to="/chat/demo">Try live demo</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features - Bento-style grid */}
      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-center text-h3 font-semibold text-foreground mb-12">
            Why conversational forms?
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(({ icon: Icon, title, description }, i) => (
              <div
                key={title}
                className="group rounded-2xl border border-border bg-card p-6 shadow-card transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-gradient-to-br from-primary/5 to-accent/5 p-12 text-center">
          <h2 className="text-2xl font-bold text-foreground">
            Ready to transform your forms?
          </h2>
          <p className="mt-4 text-muted-foreground">
            Join product marketers, sales teams, and growth hackers who use conversational agents.
          </p>
          <Button size="lg" className="mt-8" asChild>
            <Link to="/signup">Create your first agent</Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl flex flex-col items-center justify-between gap-4 sm:flex-row">
          <span className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Agent Builder. All rights reserved.
          </span>
          <div className="flex gap-6">
            <Link to="/help" className="text-sm text-muted-foreground hover:text-foreground">
              Help
            </Link>
            <Link to="/pricing" className="text-sm text-muted-foreground hover:text-foreground">
              Pricing
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
