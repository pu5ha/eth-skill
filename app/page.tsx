import Link from 'next/link'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SkillCard } from '@/components/skills/skill-card'
import { CategoryCard } from '@/components/skills/category-card'
import { CATEGORIES } from '@/lib/constants'
import { createClient } from '@/lib/supabase/server'
import type { Skill } from '@/types'

export const dynamic = 'force-dynamic'

async function getFeaturedSkills(): Promise<Skill[]> {
  try {
    const supabase = await createClient()
    const { data: skills } = await supabase
      .from('skills')
      .select('*')
      .eq('status', 'approved')
      .order('github_stars', { ascending: false })
      .limit(6)

    return skills || []
  } catch {
    return []
  }
}

async function getRecentSkills(): Promise<Skill[]> {
  try {
    const supabase = await createClient()
    const { data: skills } = await supabase
      .from('skills')
      .select('*')
      .eq('status', 'approved')
      .order('created_at', { ascending: false })
      .limit(3)

    return skills || []
  } catch {
    return []
  }
}

async function getCategoryCounts(): Promise<Record<string, number>> {
  try {
    const supabase = await createClient()
    const counts: Record<string, number> = {}

    for (const category of CATEGORIES) {
      const { count } = await supabase
        .from('skills')
        .select('*', { count: 'exact', head: true })
        .eq('status', 'approved')
        .eq('category', category.value)

      counts[category.value] = count || 0
    }

    return counts
  } catch {
    return CATEGORIES.reduce((acc, cat) => ({ ...acc, [cat.value]: 0 }), {})
  }
}

export default async function HomePage() {
  const [featuredSkills, recentSkills, categoryCounts] = await Promise.all([
    getFeaturedSkills(),
    getRecentSkills(),
    getCategoryCounts(),
  ])

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />
        <div className="container mx-auto px-4 py-24 relative">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted px-4 py-1.5 text-sm">
              <Sparkles className="h-4 w-4 text-primary" />
              <span>Community-driven Claude Code skills</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
              Ethereum Skills for{' '}
              <span className="gradient-text">Claude Code</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover, share, and learn Ethereum development skills. From smart contracts to
              DeFi protocols, find the perfect Claude Code skill for your next project.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link href="/skills">
                <Button size="lg" className="gap-2">
                  Browse Skills
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/skills/submit">
                <Button size="lg" variant="outline">
                  Submit a Skill
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Skills */}
      {featuredSkills.length > 0 && (
        <section className="container mx-auto px-4 py-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold">Top Skills</h2>
              <p className="text-muted-foreground">Most starred on GitHub</p>
            </div>
            <Link href="/skills?sort=stars">
              <Button variant="ghost" className="gap-2">
                View all
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredSkills.map((skill) => (
              <SkillCard key={skill.id} skill={skill} />
            ))}
          </div>
        </section>
      )}

      {/* Categories */}
      <section className="container mx-auto px-4 py-16 border-t border-border">
        <div className="mb-8">
          <h2 className="text-2xl font-bold">Browse by Category</h2>
          <p className="text-muted-foreground">Find skills for your specific use case</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((category) => (
            <CategoryCard
              key={category.value}
              category={category}
              skillCount={categoryCounts[category.value]}
            />
          ))}
        </div>
      </section>

      {/* Recent Additions */}
      {recentSkills.length > 0 && (
        <section className="container mx-auto px-4 py-16 border-t border-border">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold">Recently Added</h2>
              <p className="text-muted-foreground">Fresh skills from the community</p>
            </div>
            <Link href="/skills?sort=newest">
              <Button variant="ghost" className="gap-2">
                View all
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {recentSkills.map((skill) => (
              <SkillCard key={skill.id} skill={skill} />
            ))}
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="border-t border-border bg-gradient-to-br from-primary/5 via-transparent to-secondary/5">
        <div className="container mx-auto px-4 py-24 text-center">
          <h2 className="text-3xl font-bold mb-4">Have a skill to share?</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Contribute to the community by submitting your Ethereum Claude Code skills. Help
            others build better dApps and smart contracts.
          </p>
          <Link href="/skills/submit">
            <Button size="lg">Submit Your Skill</Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
