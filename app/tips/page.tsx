import { Suspense } from 'react'
import Link from 'next/link'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { TipCard } from '@/components/tips/tip-card'
import { TipFilterPanel } from '@/components/tips/tip-filter-panel'
import { createClient } from '@/lib/supabase/server'
import type { Tip, TipCategory } from '@/types'

export const dynamic = 'force-dynamic'

interface TipsPageProps {
  searchParams: Promise<{
    q?: string
    category?: TipCategory
    sort?: 'upvotes' | 'newest'
  }>
}

async function getTips(params: {
  q?: string
  category?: TipCategory
  sort?: 'upvotes' | 'newest'
}): Promise<Tip[]> {
  try {
    const supabase = await createClient()

    let query = supabase.from('tips').select('*').eq('status', 'approved')

    if (params.q) {
      query = query.or(`title.ilike.%${params.q}%,description.ilike.%${params.q}%,prompt.ilike.%${params.q}%`)
    }

    if (params.category) {
      query = query.eq('category', params.category)
    }

    switch (params.sort) {
      case 'newest':
        query = query.order('created_at', { ascending: false })
        break
      case 'upvotes':
      default:
        query = query.order('upvote_count', { ascending: false })
        break
    }

    const { data: tips, error } = await query

    if (error) {
      console.error('Error fetching tips:', error)
      return []
    }

    return tips || []
  } catch {
    return []
  }
}

function TipsGrid({ tips }: { tips: Tip[] }) {
  if (tips.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground text-lg">No tips found matching your criteria.</p>
        <p className="text-sm text-muted-foreground mt-2">
          Try adjusting your filters or be the first to submit a tip!
        </p>
      </div>
    )
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {tips.map((tip) => (
        <TipCard key={tip.id} tip={tip} />
      ))}
    </div>
  )
}

export default async function TipsPage({ searchParams }: TipsPageProps) {
  const params = await searchParams
  const tips = await getTips(params)

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Claude Code Tips & Prompts</h1>
          <p className="text-muted-foreground">
            Community-driven collection of effective prompts for Claude Code
          </p>
        </div>
        <Link href="/tips/submit">
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Submit Tip
          </Button>
        </Link>
      </div>

      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        <aside className="space-y-6">
          <Suspense fallback={<div className="h-64 bg-muted animate-pulse rounded-lg" />}>
            <TipFilterPanel />
          </Suspense>
        </aside>

        <main>
          <div className="mb-4 text-sm text-muted-foreground">
            {tips.length} tip{tips.length !== 1 ? 's' : ''} found
          </div>
          <TipsGrid tips={tips} />
        </main>
      </div>
    </div>
  )
}
