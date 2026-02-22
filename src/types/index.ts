export type FieldType =
  | 'text'
  | 'email'
  | 'number'
  | 'select'
  | 'checkbox'
  | 'date'
  | 'file'

export interface FieldValidation {
  required?: boolean
  min?: number
  max?: number
  pattern?: string
  message?: string
}

export interface AgentField {
  id: string
  key: string
  label: string
  type: FieldType
  placeholder?: string
  options?: string[]
  validation?: FieldValidation
  order: number
}

export interface AgentPersona {
  name: string
  systemPrompt: string
  tone?: 'friendly' | 'professional' | 'casual' | 'formal'
  avatarUrl?: string
}

export interface Agent {
  id: string
  name: string
  slug: string
  description?: string
  fields: AgentField[]
  persona: AgentPersona
  appearance?: {
    primaryColor?: string
    headerText?: string
  }
  published: boolean
  createdAt: string
  updatedAt: string
}

export interface Session {
  id: string
  agentId: string
  status: 'in_progress' | 'completed' | 'abandoned'
  extractedFields: Record<string, unknown>
  metadata?: {
    userAgent?: string
    utmSource?: string
  }
  createdAt: string
  updatedAt: string
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: string
}
