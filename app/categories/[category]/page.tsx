import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { SkillCard } from '@/components/skills/skill-card'
import { CategoryCard } from '@/components/skills/category-card'
import { CATEGORIES, getCategoryByValue } from '@/lib/constants'
import { createClient } from '@/lib/supabase/server'
import type { Category, Skill } from '@/types'

export const dynamic = 'force-dynamic'

interface CategoryPageProps {
  params: Promise<{ category: Category }>
}

async function getSkillsByCategory(category: Category): Promise<Skill[]> {
  try {
    const supabase = await createClient()
    const { data: skills, error } = await supabase
      .from('skills')
      .select('*')
      .eq('status', 'approved')
      .eq('category', category)
      .order('upvote_count', { ascending: false })

    if (error) {
      console.error('Error fetching skills:', error)
      return []
    }

    return skills || []
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: CategoryPageProps) {
  const { category } = await params
  const categoryInfo = getCategoryByValue(category)

  if (!categoryInfo) {
    return { title: 'Category Not Found' }
  }

  return {
    title: `${categoryInfo.label} Skills | ETH Skills Dashboard`,
    description: categoryInfo.description,
  }
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params
  const categoryInfo = getCategoryByValue(category)

  if (!categoryInfo) {
    notFound()
  }

  const skills = await getSkillsByCategory(category)
  const otherCategories = CATEGORIES.filter((c) => c.value !== category)

  return (
    <div className="container mx-auto px-4 py-8">
      <Link
        href="/skills"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to All Skills
      </Link>

      {/* Category Header */}
      <div className="mb-12">
        <div className="flex items-center gap-4 mb-4">
          <span className="text-5xl">{categoryInfo.icon}</span>
          <div>
            <h1 className="text-3xl font-bold">{categoryInfo.label}</h1>
            <p className="text-muted-foreground">{categoryInfo.description}</p>
          </div>
        </div>
        <p className="text-sm text-muted-foreground">
          {skills.length} skill{skills.length !== 1 ? 's' : ''} in this category
        </p>
      </div>

      {/* Skills Grid */}
      {skills.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mb-16">
          {skills.map((skill) => (
            <SkillCard key={skill.id} skill={skill} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 mb-16">
          <p className="text-muted-foreground text-lg">No skills in this category yet.</p>
          <p className="text-sm text-muted-foreground mt-2">
            Be the first to{' '}
            <Link href="/skills/submit" className="text-primary hover:underline">
              submit a skill
            </Link>
            !
          </p>
        </div>
      )}

      {/* Other Categories */}
      <div className="border-t border-border pt-12">
        <h2 className="text-2xl font-bold mb-6">Explore Other Categories</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {otherCategories.map((cat) => (
            <CategoryCard key={cat.value} category={cat} />
          ))}
        </div>
      </div>
    </div>
  )
}
