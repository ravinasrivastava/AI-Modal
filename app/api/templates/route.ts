import { NextResponse } from "next/server"
import type { PromptTemplate } from "@/lib/types"

const templates: PromptTemplate[] = [
  {
    id: "1",
    name: "Code Review",
    category: "Development",
    content: "Review the following code and provide suggestions for improvement:\n\n",
  },
  {
    id: "2",
    name: "Technical Documentation",
    category: "Development",
    content: "Generate comprehensive technical documentation for the following:\n\n",
  },
  {
    id: "3",
    name: "Creative Writing",
    category: "Writing",
    content: "Write a creative story about:\n\n",
  },
  {
    id: "4",
    name: "Data Analysis",
    category: "Analysis",
    content: "Analyze the following data and provide insights:\n\n",
  },
  {
    id: "5",
    name: "Email Draft",
    category: "Communication",
    content: "Draft a professional email for:\n\n",
  },
  {
    id: "6",
    name: "Brainstorming",
    category: "Creative",
    content: "Generate creative ideas for:\n\n",
  },
]

export async function GET() {
  await new Promise((resolve) => setTimeout(resolve, 100))
  return NextResponse.json(templates)
}
