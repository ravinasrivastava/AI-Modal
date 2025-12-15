import type { Preview } from "@storybook/react"
import { ThemeProvider } from "../contexts/theme-context"
import { ChatProvider } from "../contexts/chat-context"
import "../app/globals.css"

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: "dark",
      values: [
        {
          name: "dark",
          value: "#0a0a0a",
        },
        {
          name: "light",
          value: "#ffffff",
        },
      ],
    },
  },
  decorators: [
    (Story) => (
      <ThemeProvider>
        <ChatProvider>
          <Story />
        </ChatProvider>
      </ThemeProvider>
    ),
  ],
}

export default preview
