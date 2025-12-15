"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Save, Upload } from "lucide-react"
import type { PromptTemplate } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"

interface PromptEditorProps {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
  disabled?: boolean
}

export function PromptEditor({ value, onChange, onSubmit, disabled }: PromptEditorProps) {
  const [templates, setTemplates] = useState<PromptTemplate[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedTemplate, setSelectedTemplate] = useState<string>("")

  useEffect(() => {
    fetch("/api/templates")
      .then((res) => res.json())
      .then((data) => {
        setTemplates(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const handleTemplateSelect = (templateId: string) => {
    setSelectedTemplate(templateId)
    const template = templates.find((t) => t.id === templateId)
    if (template) {
      onChange(template.content)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      e.preventDefault()
      onSubmit()
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <div className="flex-1">
          <Label htmlFor="template-select" className="text-sm font-medium mb-2 block">
            Prompt Template
          </Label>
          <Select value={selectedTemplate} onValueChange={handleTemplateSelect} disabled={loading}>
            <SelectTrigger
              id="template-select"
              className="w-full bg-card border-border"
              aria-label="Select prompt template"
            >
              <SelectValue placeholder={loading ? "Loading templates..." : "Choose a template"} />
            </SelectTrigger>
            <SelectContent>
              {templates.map((template) => (
                <SelectItem key={template.id} value={template.id}>
                  <div className="flex flex-col items-start">
                    <span className="font-medium">{template.name}</span>
                    <span className="text-xs text-muted-foreground">{template.category}</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex gap-2 self-end">
          <Button
            variant="outline"
            size="icon"
            className="shrink-0 bg-transparent"
            disabled={disabled || !value}
            aria-label="Save template"
          >
            <Save className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="shrink-0 bg-transparent"
            disabled={disabled}
            aria-label="Load template"
          >
            <Upload className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div>
        <Label htmlFor="prompt-input" className="text-sm font-medium mb-2 block">
          Your Prompt
        </Label>
        <Textarea
          id="prompt-input"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Enter your prompt here... (Cmd/Ctrl + Enter to submit)"
          className="min-h-[200px] bg-card border-border resize-none font-mono text-sm"
          disabled={disabled}
          aria-label="Prompt input"
        />
        <p className="text-xs text-muted-foreground mt-2">
          Press <kbd className="px-1.5 py-0.5 rounded bg-muted">⌘ + Enter</kbd> to submit
        </p>
      </div>
    </div>
  )
}
