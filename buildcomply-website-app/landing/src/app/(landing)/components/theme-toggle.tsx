//==============================================================
// FILE: (landing)/components/theme-toggle.tsx
//==============================================================

'use client'

import * as React from 'react'

import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'

import { Button } from '@/app/(landing)/components/ui/button'

export function ThemeToggle(): React.ReactElement {
  const { theme, setTheme } = useTheme()

  return (
    <Button
      variant="outline"
      size="icon"
      className="size-8"
      onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
      <Sun className="size-4 scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
      <Moon className="absolute size-4 scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  )
}
