import Link from 'next/link'
import { ArrowUp, User } from 'lucide-react'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { getTipCategoryByValue } from '@/lib/constants'
import { truncate } from '@/lib/utils'
import type { Tip } from '@/types'

interface TipCardProps {
  tip: Tip
}

export function TipCard({ tip }: TipCardProps) {
  const category = getTipCategoryByValue(tip.category)

  return (
    <Link href={`/tips/${tip.slug}`}>
      <Card className="h-full card-hover cursor-pointer">
        <CardHeader className="space-y-3">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <h3 className="font-semibold text-lg leading-tight">{tip.title}</h3>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <User className="h-3 w-3" />
                <span>{tip.author_name}</span>
              </div>
            </div>
            <div className="flex items-center gap-1 text-muted-foreground">
              <ArrowUp className="h-4 w-4" />
              <span className="text-sm font-medium">{tip.upvote_count}</span>
            </div>
          </div>
          {category && (
            <Badge variant="secondary">
              {category.icon} {category.label}
            </Badge>
          )}
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">{truncate(tip.description, 120)}</p>
        </CardContent>
        <CardFooter>
          <div className="flex flex-wrap gap-1">
            {tip.tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
            {tip.tags.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{tip.tags.length - 3}
              </Badge>
            )}
          </div>
        </CardFooter>
      </Card>
    </Link>
  )
}
