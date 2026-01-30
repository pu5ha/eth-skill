import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StarCountProps {
  count: number
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function StarCount({ count, size = 'md', className }: StarCountProps) {
  const sizeClasses = {
    sm: 'h-3 w-3',
    md: 'h-4 w-4',
    lg: 'h-5 w-5',
  }

  const textClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
  }

  return (
    <div className={cn('flex items-center gap-1 text-muted-foreground', className)}>
      <Star className={cn(sizeClasses[size], 'fill-yellow-500 text-yellow-500')} />
      <span className={cn('font-medium', textClasses[size])}>
        {count.toLocaleString()}
      </span>
    </div>
  )
}
