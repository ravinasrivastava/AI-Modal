"use client"

import { useState } from "react"
import { Send, Loader2, Trash2 } from "lucide-react"
import { Sidebar } from "@/components/sidebar"
import { PromptEditor } from "@/components/prompt-editor"
import { ChatOutput } from "@/components/chat-output"
import { Button } from "@/components/ui/button"
import { useChat } from "@/contexts/chat-context"
import type { Message } from "@/lib/types"

export default function HomePage() {
  const [prompt, setPrompt] = useState("")
  const [loading, setLoading] = useState(false)
  const { addMessage, clearMessages } = useChat()

  const handleSubmit = async () => {
    if (!prompt.trim() || loading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: prompt,
      timestamp: new Date(),
    }

    addMessage(userMessage)
    setLoading(true)

    // Simulate AI response
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: `This is a simulated response to: "${prompt}"\n\nIn a production environment, this would connect to an actual AI API endpoint to generate a real response based on the selected model and parameters.`,
        timestamp: new Date(),
      }
      addMessage(assistantMessage)
      setPrompt("")
      setLoading(false)
    }, 1500)
  }

  const handleClear = () => {
    clearMessages()
    setPrompt("")
  }

  return (
    <div className="flex h-screen bg-background text-foreground">
      <Sidebar />

      <main className="flex-1 flex flex-col">
        <div className="flex-1 grid lg:grid-cols-2 gap-4 p-6">
          {/* Left Panel - Input */}
          <div className="flex flex-col gap-4 bg-card rounded-lg border border-border p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Prompt Input</h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleClear}
                className="text-muted-foreground hover:text-foreground"
                aria-label="Clear chat"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Clear
              </Button>
            </div>

            <div className="flex-1 flex flex-col">
              <PromptEditor value={prompt} onChange={setPrompt} onSubmit={handleSubmit} disabled={loading} />

              <div className="mt-4 pt-4 border-t border-border">
                <Button onClick={handleSubmit} disabled={!prompt.trim() || loading} className="w-full" size="lg">
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 mr-2" />
                      Send Message
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>

          {/* Right Panel - Output */}
          <div className="bg-card rounded-lg border border-border overflow-hidden">
            <ChatOutput />
          </div>
        </div>
      </main>
    </div>
  )
}
