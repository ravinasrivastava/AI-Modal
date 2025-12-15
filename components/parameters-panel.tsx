"use client"

import { useChat } from "@/contexts/chat-context"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Input } from "@/components/ui/input"

export function ParametersPanel() {
  const { currentSession, updateParameters } = useChat()

  if (!currentSession) return null

  const { parameters } = currentSession

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center justify-between mb-2">
          <Label htmlFor="temperature" className="text-sm font-medium">
            Temperature
          </Label>
          <Input
            id="temperature-value"
            type="number"
            value={parameters.temperature}
            onChange={(e) => updateParameters({ temperature: Number.parseFloat(e.target.value) })}
            min={0}
            max={2}
            step={0.1}
            className="w-16 h-8 text-xs bg-card border-border text-center"
            aria-label="Temperature value"
          />
        </div>
        <Slider
          id="temperature"
          value={[parameters.temperature]}
          onValueChange={([value]) => updateParameters({ temperature: value })}
          min={0}
          max={2}
          step={0.1}
          className="w-full"
          aria-label="Temperature slider"
        />
        <p className="text-xs text-muted-foreground mt-1">
          Controls randomness. Lower is more focused, higher is more creative.
        </p>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <Label htmlFor="max-tokens" className="text-sm font-medium">
            Max Tokens
          </Label>
          <Input
            id="max-tokens-value"
            type="number"
            value={parameters.maxTokens}
            onChange={(e) => updateParameters({ maxTokens: Number.parseInt(e.target.value) })}
            min={1}
            max={4096}
            step={1}
            className="w-20 h-8 text-xs bg-card border-border text-center"
            aria-label="Max tokens value"
          />
        </div>
        <Slider
          id="max-tokens"
          value={[parameters.maxTokens]}
          onValueChange={([value]) => updateParameters({ maxTokens: value })}
          min={1}
          max={4096}
          step={1}
          className="w-full"
          aria-label="Max tokens slider"
        />
        <p className="text-xs text-muted-foreground mt-1">Maximum length of the response.</p>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <Label htmlFor="top-p" className="text-sm font-medium">
            Top P
          </Label>
          <Input
            id="top-p-value"
            type="number"
            value={parameters.topP}
            onChange={(e) => updateParameters({ topP: Number.parseFloat(e.target.value) })}
            min={0}
            max={1}
            step={0.1}
            className="w-16 h-8 text-xs bg-card border-border text-center"
            aria-label="Top P value"
          />
        </div>
        <Slider
          id="top-p"
          value={[parameters.topP]}
          onValueChange={([value]) => updateParameters({ topP: value })}
          min={0}
          max={1}
          step={0.1}
          className="w-full"
          aria-label="Top P slider"
        />
        <p className="text-xs text-muted-foreground mt-1">Nucleus sampling threshold.</p>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <Label htmlFor="frequency-penalty" className="text-sm font-medium">
            Frequency Penalty
          </Label>
          <Input
            id="frequency-penalty-value"
            type="number"
            value={parameters.frequencyPenalty}
            onChange={(e) => updateParameters({ frequencyPenalty: Number.parseFloat(e.target.value) })}
            min={0}
            max={2}
            step={0.1}
            className="w-16 h-8 text-xs bg-card border-border text-center"
            aria-label="Frequency penalty value"
          />
        </div>
        <Slider
          id="frequency-penalty"
          value={[parameters.frequencyPenalty]}
          onValueChange={([value]) => updateParameters({ frequencyPenalty: value })}
          min={0}
          max={2}
          step={0.1}
          className="w-full"
          aria-label="Frequency penalty slider"
        />
        <p className="text-xs text-muted-foreground mt-1">Reduces repetition of token sequences.</p>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <Label htmlFor="presence-penalty" className="text-sm font-medium">
            Presence Penalty
          </Label>
          <Input
            id="presence-penalty-value"
            type="number"
            value={parameters.presencePenalty}
            onChange={(e) => updateParameters({ presencePenalty: Number.parseFloat(e.target.value) })}
            min={0}
            max={2}
            step={0.1}
            className="w-16 h-8 text-xs bg-card border-border text-center"
            aria-label="Presence penalty value"
          />
        </div>
        <Slider
          id="presence-penalty"
          value={[parameters.presencePenalty]}
          onValueChange={([value]) => updateParameters({ presencePenalty: value })}
          min={0}
          max={2}
          step={0.1}
          className="w-full"
          aria-label="Presence penalty slider"
        />
        <p className="text-xs text-muted-foreground mt-1">Encourages talking about new topics.</p>
      </div>
    </div>
  )
}
