"use client"

import { Settings, Zap } from "lucide-react"
import { ModelSelector } from "./model-selector"
import { ParametersPanel } from "./parameters-panel"
import { ThemeToggle } from "./theme-toggle"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"

export function Sidebar() {
  return (
    <aside className="w-80 border-r border-border bg-secondary/30 flex flex-col">
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-accent flex items-center justify-center">
              <Zap className="h-5 w-5 text-white" />
            </div>
            <h1 className="text-xl font-bold">AI Playground</h1>
          </div>
          <ThemeToggle />
        </div>
      </div>

      <ScrollArea className="flex-1 p-4">
        <div className="space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Settings className="h-4 w-4 text-muted-foreground" />
              <h2 className="text-sm font-semibold uppercase tracking-wide">Model Selection</h2>
            </div>
            <ModelSelector />
          </div>

          <Separator />

          <div>
            <div className="flex items-center gap-2 mb-3">
              <Settings className="h-4 w-4 text-muted-foreground" />
              <h2 className="text-sm font-semibold uppercase tracking-wide">Parameters</h2>
            </div>
            <ParametersPanel />
          </div>
        </div>
      </ScrollArea>
    </aside>
  )
}
