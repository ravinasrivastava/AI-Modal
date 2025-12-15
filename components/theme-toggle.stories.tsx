import type { Meta, StoryObj } from "@storybook/react"
import { ThemeToggle } from "./theme-toggle"

const meta: Meta<typeof ThemeToggle> = {
  title: "Components/ThemeToggle",
  component: ThemeToggle,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
}

export default meta
type Story = StoryObj<typeof ThemeToggle>

export const Default: Story = {}

export const InHeader: Story = {
  render: () => (
    <div className="flex items-center gap-4 p-4 bg-secondary/30 border border-border rounded-lg">
      <h2 className="text-lg font-semibold">AI Playground</h2>
      <div className="ml-auto">
        <ThemeToggle />
      </div>
    </div>
  ),
}
