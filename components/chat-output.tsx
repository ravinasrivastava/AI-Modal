
"use client"

import { useState, useEffect } from "react"
import { Copy, Download, Check } from "lucide-react"
import { useChat } from "@/contexts/chat-context"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"

/**
 * Client-only time renderer
 * Prevents hydration mismatch
 */
function ClientTime({ timestamp }: { timestamp: string | number | Date }) {
  const [time, setTime] = useState<string | null>(null)

  useEffect(() => {
    setTime(new Date(timestamp).toLocaleTimeString())
  }, [timestamp])

  if (!time) return null

  return (
    <span className="text-xs text-muted-foreground mt-2 block">
      {time}
    </span>
  )
}

export function ChatOutput() {
  const { currentSession } = useChat()
  const [copiedId, setCopiedId] = useState<string | null>(null)

  if (!currentSession) return null

  const handleCopy = async (content: string, id: string) => {
    await navigator.clipboard.writeText(content)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  const handleDownload = () => {
    try {
      const json = JSON.stringify(currentSession.messages, null, 2)
      const blob = new Blob([json], { type: "application/json" })
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `chat-${currentSession.id}-${Date.now()}.json`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    } catch (error) {
      console.error("Failed to download chat:", error)
    }
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <h2 className="text-lg font-semibold">Chat Output</h2>
        <Button
          variant="outline"
          size="sm"
          onClick={handleDownload}
          disabled={currentSession.messages.length === 0}
          aria-label="Download chat as JSON"
        >
          <Download className="h-4 w-4 mr-2" />
          Download JSON
        </Button>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-4">
        {currentSession.messages.length === 0 ? (
          <div className="flex items-center justify-center h-full text-muted-foreground">
            <p>No messages yet. Start a conversation!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {currentSession.messages.map((message) => (
              <div
                key={message.id}
                className={`group rounded-lg p-4 ${
                  message.role === "user"
                    ? "bg-primary/10 ml-auto max-w-[80%]"
                    : "bg-muted max-w-[80%]"
                }`}
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span className="text-xs font-medium text-muted-foreground uppercase">
                    {message.role}
                  </span>

                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => handleCopy(message.content, message.id)}
                    aria-label="Copy message"
                  >
                    {copiedId === message.id ? (
                      <Check className="h-3 w-3 text-success" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                  </Button>
                </div>

                {/* Content */}
                <p className="text-sm whitespace-pre-wrap leading-relaxed">
                  {message.content}
                </p>

                {/* Time (client-only) */}
                <ClientTime timestamp={message.timestamp} />
              </div>
            ))}
          </div>
        )}
      </ScrollArea>
    </div>
  )
}
