import { Suspense } from 'react'
import { SkillCard } from '@/components/skills/skill-card'
import { SearchInput } from '@/components/forms/search-input'
import { FilterPanel } from '@/components/forms/filter-panel'
import { createClient } from '@/lib/supabase/server'
import type { Skill, Category, Difficulty } from '@/types'

export const dynamic = 'force-dynamic'

interface SkillsPageProps {
  searchParams: Promise<{
    q?: string
    category?: Category
    difficulty?: Difficulty
    tags?: string
    sort?: 'stars' | 'newest' | 'name'
  }>
}

async function getSkills(params: {
  q?: string
  category?: Category
  difficulty?: Difficulty
  tags?: string
  sort?: 'stars' | 'newest' | 'name'
}): Promise<Skill[]> {
  try {
    const supabase = await createClient()

    let query = supabase.from('skills').select('*').eq('status', 'approved')

    // Search filter
    if (params.q) {
      query = query.or(`name.ilike.%${params.q}%,description.ilike.%${params.q}%`)
    }

    // Category filter
    if (params.category) {
      query = query.eq('category', params.category)
    }

    // Difficulty filter
    if (params.difficulty) {
      query = query.eq('difficulty', params.difficulty)
    }

    // Tags filter
    if (params.tags) {
      const tagsArray = params.tags.split(',')
      query = query.overlaps('tags', tagsArray)
    }

    // Sorting
    switch (params.sort) {
      case 'newest':
        query = query.order('created_at', { ascending: false })
        break
      case 'name':
        query = query.order('name', { ascending: true })
        break
      case 'stars':
      default:
        query = query.order('github_stars', { ascending: false })
        break
    }

    const { data: skills, error } = await query

    if (error) {
      console.error('Error fetching skills:', error)
      return []
    }

    return skills || []
  } catch {
    return []
  }
}

function SkillsGrid({ skills }: { skills: Skill[] }) {
  if (skills.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground text-lg">No skills found matching your criteria.</p>
        <p className="text-sm text-muted-foreground mt-2">
          Try adjusting your filters or search query.
        </p>
      </div>
    )
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {skills.map((skill) => (
        <SkillCard key={skill.id} skill={skill} />
      ))}
    </div>
  )
}

export default async function SkillsPage({ searchParams }: SkillsPageProps) {
  const params = await searchParams
  const skills = await getSkills(params)

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Browse Skills</h1>
        <p className="text-muted-foreground">
          Discover Claude Code skills for Ethereum development
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        {/* Sidebar Filters */}
        <aside className="space-y-6">
          <Suspense fallback={<div className="h-10 bg-muted animate-pulse rounded-lg" />}>
            <SearchInput />
          </Suspense>
          <Suspense fallback={<div className="h-64 bg-muted animate-pulse rounded-lg" />}>
            <FilterPanel />
          </Suspense>
        </aside>

        {/* Skills Grid */}
        <main>
          <div className="mb-4 text-sm text-muted-foreground">
            {skills.length} skill{skills.length !== 1 ? 's' : ''} found
          </div>
          <SkillsGrid skills={skills} />
        </main>
      </div>
    </div>
  )
}
