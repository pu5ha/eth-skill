import Link from 'next/link'
import { ExternalLink, User } from 'lucide-react'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { StarCount } from '@/components/skills/star-count'
import { getCategoryByValue, getDifficultyByValue } from '@/lib/constants'
import { truncate } from '@/lib/utils'
import type { Skill } from '@/types'

interface SkillCardProps {
  skill: Skill
}

export function SkillCard({ skill }: SkillCardProps) {
  const category = getCategoryByValue(skill.category)
  const difficulty = skill.difficulty ? getDifficultyByValue(skill.difficulty) : null

  return (
    <Link href={`/skills/${skill.slug}`}>
      <Card className="h-full card-hover cursor-pointer">
        <CardHeader className="space-y-3">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <h3 className="font-semibold text-lg leading-tight">{skill.name}</h3>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <User className="h-3 w-3" />
                <span>{skill.author_name}</span>
              </div>
            </div>
            {skill.github_url && (
              <StarCount count={skill.github_stars || 0} size="sm" />
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {category && <Badge variant="secondary">{category.label}</Badge>}
            {difficulty && (
              <Badge variant="outline" className={difficulty.color}>
                {difficulty.label}
              </Badge>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">{truncate(skill.description, 120)}</p>
        </CardContent>
        <CardFooter className="flex items-center justify-between">
          <div className="flex flex-wrap gap-1">
            {skill.tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
            {skill.tags.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{skill.tags.length - 3}
              </Badge>
            )}
          </div>
          {skill.github_url && (
            <ExternalLink className="h-4 w-4 text-muted-foreground" />
          )}
        </CardFooter>
      </Card>
    </Link>
  )
}
