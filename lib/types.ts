export interface AIModel {
  id: string
  name: string
  provider: string
  description: string
  maxTokens: number
}

export interface PromptTemplate {
  id: string
  name: string
  content: string
  category: string
}

export interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

export interface ChatSession {
  id: string
  messages: Message[]
  model: string
  parameters: ModelParameters
}

export interface ModelParameters {
  temperature: number
  maxTokens: number
  topP: number
  frequencyPenalty: number
  presencePenalty: number
}
