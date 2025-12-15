"use client"

import type { Meta, StoryObj } from "@storybook/react"
import { ChatOutput } from "./chat-output"
import { useChat } from "@/contexts/chat-context"
import { useEffect } from "react"
import type { Message } from "@/lib/types"

const meta: Meta<typeof ChatOutput> = {
  title: "Components/ChatOutput",
  component: ChatOutput,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
}

export default meta
type Story = StoryObj<typeof ChatOutput>

export const Empty: Story = {
  render: () => (
    <div className="h-[500px]">
      <ChatOutput />
    </div>
  ),
}

export const WithMessages: Story = {
  render: () => {
    const { addMessage } = useChat()

    useEffect(() => {
      const messages: Message[] = [
        {
          id: "1",
          role: "user",
          content: "What is the capital of France?",
          timestamp: new Date("2025-01-01T10:00:00"),
        },
        {
          id: "2",
          role: "assistant",
          content:
            "The capital of France is Paris. It is known for its iconic landmarks such as the Eiffel Tower, Louvre Museum, and Notre-Dame Cathedral.",
          timestamp: new Date("2025-01-01T10:00:05"),
        },
        {
          id: "3",
          role: "user",
          content: "Tell me more about the Eiffel Tower.",
          timestamp: new Date("2025-01-01T10:01:00"),
        },
        {
          id: "4",
          role: "assistant",
          content:
            "The Eiffel Tower is a wrought-iron lattice tower on the Champ de Mars in Paris. It was designed by Gustave Eiffel and completed in 1889 for the World's Fair. Standing at 330 meters tall, it was the tallest man-made structure in the world until 1930.",
          timestamp: new Date("2025-01-01T10:01:10"),
        },
      ]

      messages.forEach((msg) => addMessage(msg))
    }, [addMessage])

    return (
      <div className="h-[500px] bg-card border border-border rounded-lg">
        <ChatOutput />
      </div>
    )
  },
}
