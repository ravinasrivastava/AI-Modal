// "use client"

// import { Moon, Sun } from "lucide-react"
// import { useTheme } from "@/contexts/theme-context"
// import { Button } from "@/components/ui/button"

// export function ThemeToggle() {
//   const { theme, toggleTheme } = useTheme()

//   return (
//     <Button
//       variant="outline"
//       size="icon"
//       onClick={toggleTheme}
//       className="bg-card border-border hover:bg-muted"
//       aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
//     >
//       {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
//     </Button>
//   )
// }
"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  // hydration fix
  useEffect(() => setMounted(true), [])
  if (!mounted) return null

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="bg-card border-border hover:bg-muted"
      aria-label="Toggle theme"
    >
      {theme === "dark" ? (
        <Sun className="h-5 w-5" />
      ) : (
        <Moon className="h-5 w-5" />
      )}
    </Button>
  )
}
