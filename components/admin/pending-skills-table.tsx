'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Check, X, Eye, Loader2, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CodeBlock } from '@/components/skills/code-block'
import { MarkdownRenderer } from '@/components/skills/markdown-renderer'
import { getCategoryByValue, getDifficultyByValue } from '@/lib/constants'
import { formatDate } from '@/lib/utils'
import type { Skill } from '@/types'

interface PendingSkillsTableProps {
  skills: Skill[]
}

export function PendingSkillsTable({ skills: initialSkills }: PendingSkillsTableProps) {
  const router = useRouter()
  const [skills, setSkills] = useState(initialSkills)
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [loadingId, setLoadingId] = useState<string | null>(null)

  const handleAction = async (skillId: string, status: 'approved' | 'rejected') => {
    setLoadingId(skillId)
    try {
      const response = await fetch(`/api/skills/${skillId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      })

      if (response.ok) {
        setSkills((prev) => prev.filter((s) => s.id !== skillId))
        router.refresh()
      }
    } catch (error) {
      console.error('Error updating skill:', error)
    } finally {
      setLoadingId(null)
    }
  }

  const handleDelete = async (skillId: string) => {
    if (!confirm('Are you sure you want to delete this skill?')) return

    setLoadingId(skillId)
    try {
      const response = await fetch(`/api/skills/${skillId}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        setSkills((prev) => prev.filter((s) => s.id !== skillId))
        router.refresh()
      }
    } catch (error) {
      console.error('Error deleting skill:', error)
    } finally {
      setLoadingId(null)
    }
  }

  if (skills.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6 text-center">
          <p className="text-muted-foreground">No pending skills to review.</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {skills.map((skill) => {
        const category = getCategoryByValue(skill.category)
        const difficulty = skill.difficulty ? getDifficultyByValue(skill.difficulty) : null
        const isExpanded = expandedId === skill.id
        const isLoading = loadingId === skill.id

        return (
          <Card key={skill.id}>
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <CardTitle className="text-lg">{skill.name}</CardTitle>
                  <div className="flex flex-wrap gap-2">
                    {category && (
                      <Badge variant="secondary">
                        {category.icon} {category.label}
                      </Badge>
                    )}
                    {difficulty && (
                      <Badge variant="outline" className={difficulty.color}>
                        {difficulty.label}
                      </Badge>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setExpandedId(isExpanded ? null : skill.id)}
                  >
                    <Eye className="h-4 w-4 mr-1" />
                    {isExpanded ? 'Hide' : 'View'}
                  </Button>
                  <Button
                    variant="default"
                    size="sm"
                    onClick={() => handleAction(skill.id, 'approved')}
                    disabled={isLoading}
                    className="bg-success hover:bg-success/90"
                  >
                    {isLoading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Check className="h-4 w-4 mr-1" />
                    )}
                    Approve
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleAction(skill.id, 'rejected')}
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <X className="h-4 w-4 mr-1" />
                    )}
                    Reject
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(skill.id)}
                    disabled={isLoading}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </div>
            </CardHeader>

            <CardContent>
              <div className="text-sm text-muted-foreground mb-4">
                <span>By {skill.author_name}</span>
                {skill.author_github && <span> (@{skill.author_github})</span>}
                <span> • Submitted {formatDate(skill.created_at)}</span>
              </div>

              <p className="text-sm">{skill.description}</p>

              {skill.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-3">
                  {skill.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              )}

              {isExpanded && (
                <div className="mt-6 space-y-6 border-t border-border pt-6">
                  <div>
                    <h4 className="font-semibold mb-2">Installation</h4>
                    <CodeBlock code={skill.installation} />
                  </div>

                  {skill.usage_examples && (
                    <div>
                      <h4 className="font-semibold mb-2">Usage Examples</h4>
                      <MarkdownRenderer content={skill.usage_examples} />
                    </div>
                  )}

                  {skill.compatibility && (
                    <div>
                      <h4 className="font-semibold mb-2">Compatibility</h4>
                      <p className="text-sm text-muted-foreground">{skill.compatibility}</p>
                    </div>
                  )}

                  {skill.github_url && (
                    <div>
                      <h4 className="font-semibold mb-2">GitHub URL</h4>
                      <a
                        href={skill.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-primary hover:underline"
                      >
                        {skill.github_url}
                      </a>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
