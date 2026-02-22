import { createBrowserRouter, Navigate } from 'react-router-dom'
import { PublicLayout } from '@/components/layout/public-layout'
import { DashboardLayout } from '@/components/layout/dashboard-layout'

// Lazy load pages for code splitting
import { LandingPage } from '@/pages/landing'
import { LoginPage } from '@/pages/auth/login'
import { SignupPage } from '@/pages/auth/signup'
import { DashboardPage } from '@/pages/dashboard'
import { AgentsListPage } from '@/pages/dashboard/agents-list'
import { AgentBuilderPage } from '@/pages/dashboard/agent-builder'
import { SessionsListPage } from '@/pages/dashboard/sessions-list'
import { SessionDetailsPage } from '@/pages/dashboard/session-details'
import { IntegrationsPage } from '@/pages/dashboard/integrations'
import { ContentPage } from '@/pages/dashboard/content'
import { SettingsPage } from '@/pages/dashboard/settings'
import { PublicChatPage } from '@/pages/chat'
import { ProfilePage } from '@/pages/profile'
import { NotFoundPage } from '@/pages/errors/not-found'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <PublicLayout />,
    children: [
      { index: true, element: <LandingPage /> },
      { path: 'login', element: <LoginPage /> },
      { path: 'signup', element: <SignupPage /> },
      { path: 'chat/:agentSlug', element: <PublicChatPage /> },
    ],
  },
  {
    path: '/dashboard',
    element: <DashboardLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: 'agents', element: <AgentsListPage /> },
      { path: 'agents/new', element: <AgentBuilderPage /> },
      { path: 'agents/:agentId/edit', element: <AgentBuilderPage /> },
      { path: 'sessions', element: <SessionsListPage /> },
      { path: 'sessions/:sessionId', element: <SessionDetailsPage /> },
      { path: 'integrations', element: <IntegrationsPage /> },
      { path: 'content', element: <ContentPage /> },
      { path: 'settings', element: <SettingsPage /> },
      { path: 'profile', element: <ProfilePage /> },
    ],
  },
  { path: '/help', element: <Navigate to="/dashboard" replace /> },
  { path: '/pricing', element: <Navigate to="/dashboard" replace /> },
  { path: '*', element: <NotFoundPage /> },
])
