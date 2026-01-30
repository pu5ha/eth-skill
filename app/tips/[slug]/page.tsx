import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Github, User, Calendar, Tag } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { PromptDisplay } from '@/components/tips/prompt-display'
import { TipUpvoteButton } from '@/components/tips/tip-upvote-button'
import { TipCard } from '@/components/tips/tip-card'
import { createClient } from '@/lib/supabase/server'
import { getTipCategoryByValue } from '@/lib/constants'
import { formatDate } from '@/lib/utils'
import type { Tip } from '@/types'

export const dynamic = 'force-dynamic'

interface TipPageProps {
  params: Promise<{ slug: string }>
}

async function getTip(slug: string): Promise<Tip | null> {
  try {
    const supabase = await createClient()
    const { data: tip, error } = await supabase
      .from('tips')
      .select('*')
      .eq('slug', slug)
      .eq('status', 'approved')
      .single()

    if (error || !tip) {
      return null
    }

    return tip as Tip
  } catch {
    return null
  }
}

async function getRelatedTips(tip: Tip): Promise<Tip[]> {
  try {
    const supabase = await createClient()
    const { data: tips } = await supabase
      .from('tips')
      .select('*')
      .eq('status', 'approved')
      .eq('category', tip.category)
      .neq('id', tip.id)
      .order('upvote_count', { ascending: false })
      .limit(3)

    return tips || []
  } catch {
    return []
  }
}

async function getUserUpvote(tipId: string): Promise<{ userId: string | undefined; hasUpvoted: boolean }> {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return { userId: undefined, hasUpvoted: false }
    }

    const { data: upvote } = await supabase
      .from('tip_upvotes')
      .select('id')
      .eq('user_id', user.id)
      .eq('tip_id', tipId)
      .single()

    return { userId: user.id, hasUpvoted: !!upvote }
  } catch {
    return { userId: undefined, hasUpvoted: false }
  }
}

export async function generateMetadata({ params }: TipPageProps) {
  const { slug } = await params
  const tip = await getTip(slug)

  if (!tip) {
    return { title: 'Tip Not Found' }
  }

  return {
    title: `${tip.title} | Claude Code Tips`,
    description: tip.description,
  }
}

export default async function TipPage({ params }: TipPageProps) {
  const { slug } = await params
  const tip = await getTip(slug)

  if (!tip) {
    notFound()
  }

  const [relatedTips, { userId, hasUpvoted }] = await Promise.all([
    getRelatedTips(tip),
    getUserUpvote(tip.id),
  ])

  const category = getTipCategoryByValue(tip.category)

  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/tips" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8">
        <ArrowLeft className="h-4 w-4" />
        Back to Tips
      </Link>

      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <div className="space-y-8">
          <div className="space-y-4">
            {category && (
              <Link href={`/tips?category=${category.value}`}>
                <Badge variant="secondary" className="text-sm">
                  {category.icon} {category.label}
                </Badge>
              </Link>
            )}

            <h1 className="text-3xl md:text-4xl font-bold">{tip.title}</h1>

            <p className="text-lg text-muted-foreground">{tip.description}</p>

            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span>{tip.author_name}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{formatDate(tip.created_at)}</span>
              </div>
              {tip.author_github && (
                <a
                  href={`https://github.com/${tip.author_github}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-foreground"
                >
                  <Github className="h-4 w-4" />
                  <span>@{tip.author_github}</span>
                </a>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              {tip.tags.map((tag) => (
                <Badge key={tag} variant="outline" className="cursor-pointer hover:bg-muted">
                  <Tag className="h-3 w-3 mr-1" />
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Prompt</CardTitle>
            </CardHeader>
            <CardContent>
              <PromptDisplay prompt={tip.prompt} />
            </CardContent>
          </Card>
        </div>

        <aside className="space-y-6">
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col items-center gap-4">
                <TipUpvoteButton
                  tipId={tip.id}
                  initialCount={tip.upvote_count}
                  initialUpvoted={hasUpvoted}
                  userId={userId}
                />
                <p className="text-sm text-muted-foreground">
                  {hasUpvoted ? "You've upvoted this tip" : 'Upvote if you find this useful'}
                </p>
              </div>
            </CardContent>
          </Card>

          {relatedTips.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Related Tips</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {relatedTips.map((related) => (
                  <TipCard key={related.id} tip={related} />
                ))}
              </CardContent>
            </Card>
          )}
        </aside>
      </div>
    </div>
  )
}
