import { cn } from '@/src/utils/cn'

interface TopBarProps {
  sticky: boolean;
}

const TopBar = ({ sticky }: TopBarProps) => {
  return (
    <div
      className={cn(
        'top-nav fixed left-0 top-0 z-10 w-full origin-top bg-dark py-2 text-center transition-all duration-500',
        sticky ? ' scale-y-0' : 'scale-y-100',
      )}>
      <p className="font-medium text-white max-lg:text-sm">
        Miami's #1 Permit Automation Platform - Fast-track your building approvals
      </p>
    </div>
  )
}

export default TopBar