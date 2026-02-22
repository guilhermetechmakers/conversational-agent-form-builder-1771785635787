# Conversational Agent Form Builder

An AI-first conversational form builder that lets users create shareable "agents" which collect structured data via natural language dialogue instead of traditional step-by-step forms.

## Tech Stack

- **React 19** with TypeScript
- **Vite** for build
- **React Router 6** for routing
- **Tailwind CSS v3** with design system
- **Radix UI** primitives for accessible components
- **React Hook Form** + **Zod** for forms
- **TanStack React Query** for data fetching
- **Recharts** for charts
- **Sonner** for toasts

## Project Structure

```
src/
├── components/     # Reusable UI components
│   ├── layout/     # Dashboard sidebar, layouts
│   └── ui/         # Button, Card, Input, etc.
├── lib/            # Utilities (cn, api)
├── pages/          # Route pages
│   ├── auth/       # Login, Signup
│   ├── dashboard/  # Dashboard, Agents, Sessions, etc.
│   ├── chat/       # Public chat interface
│   └── errors/     # 404 page
├── routes/         # Router configuration
└── types/          # TypeScript types
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
