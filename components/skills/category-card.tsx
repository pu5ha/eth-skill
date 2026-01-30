import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import type { Category } from '@/types'

interface CategoryCardProps {
  category: {
    value: Category
    label: string
    description: string
    icon: string
  }
  skillCount?: number
}

export function CategoryCard({ category, skillCount }: CategoryCardProps) {
  return (
    <Link href={`/categories/${category.value}`}>
      <Card className="h-full card-hover cursor-pointer group">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <span className="text-3xl">{category.icon}</span>
            <ArrowRight className="h-5 w-5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
          </div>
        </CardHeader>
        <CardContent className="space-y-2">
          <h3 className="font-semibold text-lg">{category.label}</h3>
          <p className="text-sm text-muted-foreground">{category.description}</p>
          {skillCount !== undefined && (
            <p className="text-xs text-primary">{skillCount} skills</p>
          )}
        </CardContent>
      </Card>
    </Link>
  )
}
