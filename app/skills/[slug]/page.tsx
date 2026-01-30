import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Github, User, Calendar, Tag } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CodeBlock } from '@/components/skills/code-block'
import { MarkdownRenderer } from '@/components/skills/markdown-renderer'
import { StarCount } from '@/components/skills/star-count'
import { SkillCard } from '@/components/skills/skill-card'
import { createClient } from '@/lib/supabase/server'
import { getCategoryByValue, getDifficultyByValue } from '@/lib/constants'
import { formatDate } from '@/lib/utils'
import type { Skill } from '@/types'

export const dynamic = 'force-dynamic'

interface SkillPageProps {
  params: Promise<{ slug: string }>
}

async function getSkill(slug: string): Promise<Skill | null> {
  try {
    const supabase = await createClient()
    const { data: skill, error } = await supabase
      .from('skills')
      .select('*')
      .eq('slug', slug)
      .eq('status', 'approved')
      .single()

    if (error || !skill) {
      return null
    }

    return skill as Skill
  } catch {
    return null
  }
}

async function getRelatedSkills(skill: Skill): Promise<Skill[]> {
  try {
    const supabase = await createClient()
    const { data: skills } = await supabase
      .from('skills')
      .select('*')
      .eq('status', 'approved')
      .eq('category', skill.category)
      .neq('id', skill.id)
      .order('github_stars', { ascending: false })
      .limit(3)

    return skills || []
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: SkillPageProps) {
  const { slug } = await params
  const skill = await getSkill(slug)

  if (!skill) {
    return { title: 'Skill Not Found' }
  }

  return {
    title: `${skill.name} | ETH Skills Dashboard`,
    description: skill.description,
  }
}

export default async function SkillPage({ params }: SkillPageProps) {
  const { slug } = await params
  const skill = await getSkill(slug)

  if (!skill) {
    notFound()
  }

  const relatedSkills = await getRelatedSkills(skill)

  const category = getCategoryByValue(skill.category)
  const difficulty = skill.difficulty ? getDifficultyByValue(skill.difficulty) : null

  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/skills" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8">
        <ArrowLeft className="h-4 w-4" />
        Back to Skills
      </Link>

      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        {/* Main Content */}
        <div className="space-y-8">
          {/* Header */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              {category && (
                <Link href={`/categories/${category.value}`}>
                  <Badge variant="secondary" className="text-sm">
                    {category.icon} {category.label}
                  </Badge>
                </Link>
              )}
              {difficulty && (
                <Badge variant="outline" className={difficulty.color}>
                  {difficulty.label}
                </Badge>
              )}
              {skill.version && (
                <Badge variant="outline">v{skill.version}</Badge>
              )}
            </div>

            <h1 className="text-3xl md:text-4xl font-bold">{skill.name}</h1>

            <p className="text-lg text-muted-foreground">{skill.description}</p>

            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span>{skill.author_name}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{formatDate(skill.created_at)}</span>
              </div>
              {skill.author_github && (
                <a
                  href={`https://github.com/${skill.author_github}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-foreground"
                >
                  <Github className="h-4 w-4" />
                  <span>@{skill.author_github}</span>
                </a>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              {skill.tags.map((tag) => (
                <Link key={tag} href={`/skills?tags=${tag}`}>
                  <Badge variant="outline" className="cursor-pointer hover:bg-muted">
                    <Tag className="h-3 w-3 mr-1" />
                    {tag}
                  </Badge>
                </Link>
              ))}
            </div>
          </div>

          {/* Installation */}
          <Card>
            <CardHeader>
              <CardTitle>Installation</CardTitle>
            </CardHeader>
            <CardContent>
              <CodeBlock code={skill.installation} title="Installation" />
            </CardContent>
          </Card>

          {/* Usage Examples */}
          {skill.usage_examples && (
            <Card>
              <CardHeader>
                <CardTitle>Usage Examples</CardTitle>
              </CardHeader>
              <CardContent>
                <MarkdownRenderer content={skill.usage_examples} />
              </CardContent>
            </Card>
          )}

          {/* Compatibility */}
          {skill.compatibility && (
            <Card>
              <CardHeader>
                <CardTitle>Compatibility</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{skill.compatibility}</p>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <aside className="space-y-6">
          {/* GitHub Stars Card */}
          {skill.github_url && (
            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col items-center gap-4">
                  <StarCount count={skill.github_stars || 0} size="lg" />
                  <p className="text-sm text-muted-foreground">GitHub Stars</p>
                  <a href={skill.github_url} target="_blank" rel="noopener noreferrer" className="w-full">
                    <Button variant="outline" className="w-full gap-2">
                      <Github className="h-4 w-4" />
                      View on GitHub
                    </Button>
                  </a>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Related Skills */}
          {relatedSkills.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Related Skills</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {relatedSkills.map((related) => (
                  <SkillCard key={related.id} skill={related} />
                ))}
              </CardContent>
            </Card>
          )}
        </aside>
      </div>
    </div>
  )
}
