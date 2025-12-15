import type { Meta, StoryObj } from "@storybook/react"
import { ModelSelector } from "./model-selector"

const meta: Meta<typeof ModelSelector> = {
  title: "Components/ModelSelector",
  component: ModelSelector,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
}

export default meta
type Story = StoryObj<typeof ModelSelector>

export const Default: Story = {
  render: () => (
    <div className="w-[300px]">
      <ModelSelector />
    </div>
  ),
}

export const InSidebar: Story = {
  render: () => (
    <div className="w-80 p-4 bg-secondary/30 border border-border rounded-lg">
      <h3 className="text-sm font-semibold mb-3">Model Selection</h3>
      <ModelSelector />
    </div>
  ),
}
