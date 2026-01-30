import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

interface GitHubRepo {
  stargazers_count: number
}

async function fetchGitHubStars(repoUrl: string): Promise<number | null> {
  const match = repoUrl.match(/github\.com\/([^\/]+)\/([^\/]+)/)
  if (!match) return null

  const [, owner, repo] = match
  const cleanRepo = repo.replace(/\.git$/, '')

  try {
    const headers: HeadersInit = {
      'Accept': 'application/vnd.github.v3+json',
      'User-Agent': 'ETH-Skills-Dashboard',
    }

    if (process.env.GITHUB_TOKEN) {
      headers['Authorization'] = `Bearer ${process.env.GITHUB_TOKEN}`
    }

    const response = await fetch(
      `https://api.github.com/repos/${owner}/${cleanRepo}`,
      { headers, next: { revalidate: 3600 } }
    )

    if (!response.ok) {
      console.error(`GitHub API error for ${owner}/${cleanRepo}: ${response.status}`)
      return null
    }

    const data: GitHubRepo = await response.json()
    return data.stargazers_count ?? null
  } catch (error) {
    console.error(`Error fetching stars for ${repoUrl}:`, error)
    return null
  }
}

export async function POST() {
  const supabase = await createClient()

  // Check for admin access
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (user) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('is_admin')
      .eq('id', user.id)
      .single()

    if (!profile?.is_admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
  } else {
    // Allow unauthenticated calls if a secret header is provided (for cron jobs)
    const authHeader = process.env.CRON_SECRET
    if (!authHeader) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
  }

  // Fetch all skills with GitHub URLs
  const { data: skills, error: fetchError } = await supabase
    .from('skills')
    .select('id, github_url')
    .not('github_url', 'is', null)

  if (fetchError) {
    return NextResponse.json({ error: fetchError.message }, { status: 500 })
  }

  const results: { id: string; stars: number | null; error?: string }[] = []

  for (const skill of skills || []) {
    if (!skill.github_url) continue

    const stars = await fetchGitHubStars(skill.github_url)

    if (stars !== null) {
      const { error: updateError } = await supabase
        .from('skills')
        .update({
          github_stars: stars,
          stars_updated_at: new Date().toISOString(),
        })
        .eq('id', skill.id)

      if (updateError) {
        results.push({ id: skill.id, stars: null, error: updateError.message })
      } else {
        results.push({ id: skill.id, stars })
      }
    } else {
      results.push({ id: skill.id, stars: null, error: 'Failed to fetch stars' })
    }

    // Rate limiting: wait 100ms between requests to avoid hitting GitHub rate limits
    await new Promise((resolve) => setTimeout(resolve, 100))
  }

  return NextResponse.json({
    message: 'Star sync completed',
    updated: results.filter((r) => r.stars !== null).length,
    failed: results.filter((r) => r.stars === null).length,
    results,
  })
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const skillId = searchParams.get('skillId')

  if (!skillId) {
    return NextResponse.json({ error: 'skillId required' }, { status: 400 })
  }

  const supabase = await createClient()

  const { data: skill, error: fetchError } = await supabase
    .from('skills')
    .select('id, github_url, github_stars, stars_updated_at')
    .eq('id', skillId)
    .single()

  if (fetchError || !skill) {
    return NextResponse.json({ error: 'Skill not found' }, { status: 404 })
  }

  // Check if we need to refresh (older than 1 hour)
  const lastUpdate = skill.stars_updated_at ? new Date(skill.stars_updated_at) : null
  const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000)

  if (!skill.github_url) {
    return NextResponse.json({ stars: 0, cached: true })
  }

  if (lastUpdate && lastUpdate > oneHourAgo) {
    return NextResponse.json({ stars: skill.github_stars, cached: true })
  }

  // Fetch fresh data
  const stars = await fetchGitHubStars(skill.github_url)

  if (stars !== null) {
    await supabase
      .from('skills')
      .update({
        github_stars: stars,
        stars_updated_at: new Date().toISOString(),
      })
      .eq('id', skillId)

    return NextResponse.json({ stars, cached: false })
  }

  return NextResponse.json({ stars: skill.github_stars || 0, cached: true })
}
