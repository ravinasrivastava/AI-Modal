import type { Meta, StoryObj } from "@storybook/react"
import { ParametersPanel } from "./parameters-panel"

const meta: Meta<typeof ParametersPanel> = {
  title: "Components/ParametersPanel",
  component: ParametersPanel,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
  },
}

export default meta
type Story = StoryObj<typeof ParametersPanel>

export const Default: Story = {
  render: () => (
    <div className="w-80 p-4 bg-card border border-border rounded-lg">
      <h3 className="text-sm font-semibold mb-4">Model Parameters</h3>
      <ParametersPanel />
    </div>
  ),
}
