"use client"

import type { Meta, StoryObj } from "@storybook/react"
import { useState } from "react"
import { PromptEditor } from "./prompt-editor"

const meta: Meta<typeof PromptEditor> = {
  title: "Components/PromptEditor",
  component: PromptEditor,
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
  },
}

export default meta
type Story = StoryObj<typeof PromptEditor>

export const Default: Story = {
  render: () => {
    const [value, setValue] = useState("")
    return (
      <div className="max-w-2xl">
        <PromptEditor value={value} onChange={setValue} onSubmit={() => alert("Submitted: " + value)} />
      </div>
    )
  },
}

export const WithContent: Story = {
  render: () => {
    const [value, setValue] = useState("Write a creative story about a robot learning to paint.")
    return (
      <div className="max-w-2xl">
        <PromptEditor value={value} onChange={setValue} onSubmit={() => alert("Submitted: " + value)} />
      </div>
    )
  },
}

export const Disabled: Story = {
  render: () => {
    const [value, setValue] = useState("Loading...")
    return (
      <div className="max-w-2xl">
        <PromptEditor value={value} onChange={setValue} onSubmit={() => {}} disabled />
      </div>
    )
  },
}
