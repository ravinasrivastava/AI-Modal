"use client"

import { useState, useEffect } from "react"
import { Check, ChevronDown, Loader2 } from "lucide-react"
import type { AIModel } from "@/lib/types"
import { useChat } from "@/contexts/chat-context"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function ModelSelector() {
  const [models, setModels] = useState<AIModel[]>([])
  const [loading, setLoading] = useState(true)
  const { currentSession, setModel } = useChat()

  useEffect(() => {
    fetch("/api/models")
      .then((res) => res.json())
      .then((data) => {
        setModels(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const selectedModel = models.find((m) => m.id === currentSession?.model)

  // Group models by provider
  const groupedModels = models.reduce(
    (acc, model) => {
      if (!acc[model.provider]) {
        acc[model.provider] = []
      }
      acc[model.provider].push(model)
      return acc
    },
    {} as Record<string, AIModel[]>,
  )

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className="w-full justify-between bg-card hover:bg-muted border-border"
          disabled={loading}
        >
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span className="ml-2">Loading models...</span>
            </>
          ) : (
            <>
              <span className="truncate">{selectedModel?.name || "Select a model"}</span>
              <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
            </>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-[300px]" align="start">
        {Object.entries(groupedModels).map(([provider, providerModels], index) => (
          <div key={provider}>
            {index > 0 && <DropdownMenuSeparator />}
            <DropdownMenuLabel className="text-xs text-muted-foreground">{provider}</DropdownMenuLabel>
            {providerModels.map((model) => (
              <DropdownMenuItem
                key={model.id}
                onSelect={() => setModel(model.id)}
                className="flex flex-col items-start gap-1 cursor-pointer"
              >
                <div className="flex w-full items-center justify-between">
                  <span className="font-medium">{model.name}</span>
                  {currentSession?.model === model.id && <Check className="h-4 w-4 text-accent" />}
                </div>
                <span className="text-xs text-muted-foreground line-clamp-1">{model.description}</span>
              </DropdownMenuItem>
            ))}
          </div>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
