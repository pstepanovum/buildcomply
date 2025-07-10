//===========================================================
// FILE: (landing)/components/dashed-line.tsx
//===========================================================

import type { FC } from 'react'

import { cn } from '@/lib/utils'

interface DashedLineProps {
  orientation?: 'horizontal' | 'vertical'
  className?: string
}

export const DashedLine: FC<DashedLineProps> = ({ orientation = 'horizontal', className }) => {
  const isHorizontal = orientation === 'horizontal'

  return (
    <div className={cn('text-muted-foreground relative', isHorizontal ? 'h-px w-full' : 'h-full w-px', className)}>
      <div
        className={cn(
          isHorizontal
            ? [
                'h-px w-full',
                'bg-[repeating-linear-gradient(90deg,transparent,transparent_4px,currentColor_4px,currentColor_10px)]',
                '[mask-image:linear-gradient(90deg,transparent,black_25%,black_75%,transparent)]',
              ]
            : [
                'h-full w-px',
                'bg-[repeating-linear-gradient(180deg,transparent,transparent_4px,currentColor_4px,currentColor_10px)]',
                '[mask-image:linear-gradient(180deg,transparent,black_25%,black_75%,transparent)]',
              ],
        )}
      />
    </div>
  )
}
