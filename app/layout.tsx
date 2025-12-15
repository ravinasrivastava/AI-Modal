// import type React from "react"
// import type { Metadata } from "next"
// import { Geist, Geist_Mono } from "next/font/google"
// import { Analytics } from "@vercel/analytics/next"
// import { ThemeProvider } from "@/contexts/theme-context"
// import { ChatProvider } from "@/contexts/chat-context"
// import "./globals.css"

// const _geist = Geist({ subsets: ["latin"] })
// const _geistMono = Geist_Mono({ subsets: ["latin"] })

// export const metadata: Metadata = {
//   title: "AI Playground - Technical Assessment",
//   description: "A polished AI interface prototype featuring model selection, prompt templates, and parameter controls",
//   generator: "v0.app",
//   icons: {
//     icon: [
//       {
//         url: "/icon-light-32x32.png",
//         media: "(prefers-color-scheme: light)",
//       },
//       {
//         url: "/icon-dark-32x32.png",
//         media: "(prefers-color-scheme: dark)",
//       },
//       {
//         url: "/icon.svg",
//         type: "image/svg+xml",
//       },
//     ],
//     apple: "/apple-icon.png",
//   },
// }

// export const viewport = {
//   themeColor: [
//     { media: "(prefers-color-scheme: light)", color: "#ffffff" },
//     { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
//   ],
//   width: "device-width",
//   initialScale: 1,
//   userScalable: true,
// }

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode
// }>) {
//   return (
//     <html lang="en" suppressHydrationWarning>
//       <body className={`font-sans antialiased`}>
//         <ThemeProvider>
//           <ChatProvider>{children}</ChatProvider>
//         </ThemeProvider>
//         <Analytics />
//       </body>
//     </html>
//   )
// }
import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider as NextThemeProvider } from "next-themes"
import { ChatProvider } from "@/contexts/chat-context"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "AI Playground - Technical Assessment",
  description:
    "A polished AI interface prototype featuring model selection, prompt templates, and parameter controls",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <NextThemeProvider
          attribute="class"      // 🔥 MOST IMPORTANT
          defaultTheme="light"
          enableSystem={false}
        >
          <ChatProvider>{children}</ChatProvider>
        </NextThemeProvider>

        <Analytics />
      </body>
    </html>
  )
}
