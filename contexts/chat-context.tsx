"use client"

import { createContext, useContext, useState, type ReactNode } from "react"
import type { Message, ChatSession, ModelParameters } from "@/lib/types"

interface ChatContextType {
  sessions: ChatSession[]
  currentSession: ChatSession | null
  addMessage: (message: Message) => void
  clearMessages: () => void
  updateParameters: (params: Partial<ModelParameters>) => void
  setModel: (modelId: string) => void
}

const ChatContext = createContext<ChatContextType | undefined>(undefined)

const defaultParameters: ModelParameters = {
  temperature: 0.7,
  maxTokens: 2048,
  topP: 1,
  frequencyPenalty: 0,
  presencePenalty: 0,
}

const initialMessages: Message[] = [
  {
    id: "1",
    role: "user",
    content: "Explain the difference between functional and class components in React.",
    timestamp: new Date(Date.now() - 120000).toISOString(),
  },
  {
    id: "2",
    role: "assistant",
    content:
      "Functional components are simpler JavaScript functions that return JSX. With React Hooks, they can now manage state and side effects. Class components use ES6 classes and have lifecycle methods, but are now considered legacy as Hooks provide a more direct API.",
    timestamp: new Date(Date.now() - 60000).toISOString(),
  },
]

export function ChatProvider({ children }: { children: ReactNode }) {
  const [currentSession, setCurrentSession] = useState<ChatSession>({
    id: "1",
    messages: initialMessages,
    model: "gpt-4",
    parameters: defaultParameters,
  })
  const [sessions] = useState<ChatSession[]>([currentSession])

  const addMessage = (message: Message) => {
    setCurrentSession((prev) => ({
      ...prev,
      messages: [...prev.messages, message],
    }))
  }

  const clearMessages = () => {
    setCurrentSession((prev) => ({
      ...prev,
      messages: [],
    }))
  }

  const updateParameters = (params: Partial<ModelParameters>) => {
    setCurrentSession((prev) => ({
      ...prev,
      parameters: { ...prev.parameters, ...params },
    }))
  }

  const setModel = (modelId: string) => {
    setCurrentSession((prev) => ({
      ...prev,
      model: modelId,
    }))
  }

  return (
    <ChatContext.Provider
      value={{
        sessions,
        currentSession,
        addMessage,
        clearMessages,
        updateParameters,
        setModel,
      }}
    >
      {children}
    </ChatContext.Provider>
  )
}

export function useChat() {
  const context = useContext(ChatContext)
  if (!context) {
    throw new Error("useChat must be used within ChatProvider")
  }
  return context
}
