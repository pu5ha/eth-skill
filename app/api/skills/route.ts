import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get('category')
  const status = searchParams.get('status') || 'approved'

  const supabase = await createClient()

  let query = supabase.from('skills').select('*').eq('status', status)

  if (category) {
    query = query.eq('category', category)
  }

  query = query.order('github_stars', { ascending: false })

  const { data: skills, error } = await query

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(skills)
}

export async function POST(request: Request) {
  const supabase = await createClient()

  // Check authentication
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = await request.json()

  // Validate required fields
  const requiredFields = ['name', 'slug', 'description', 'author_name', 'installation', 'category']
  for (const field of requiredFields) {
    if (!body[field]) {
      return NextResponse.json({ error: `Missing required field: ${field}` }, { status: 400 })
    }
  }

  // Check if slug already exists
  const { data: existing } = await supabase
    .from('skills')
    .select('id')
    .eq('slug', body.slug)
    .single()

  if (existing) {
    return NextResponse.json({ error: 'A skill with this name already exists' }, { status: 400 })
  }

  // Create skill
  const { data: skill, error } = await supabase
    .from('skills')
    .insert({
      name: body.name,
      slug: body.slug,
      description: body.description,
      author_name: body.author_name,
      author_github: body.author_github || null,
      github_url: body.github_url || null,
      installation: body.installation,
      usage_examples: body.usage_examples || null,
      category: body.category,
      tags: body.tags || [],
      difficulty: body.difficulty || null,
      compatibility: body.compatibility || null,
      version: body.version || null,
      status: 'pending',
      submitted_by: user.id,
    })
    .select()
    .single()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(skill, { status: 201 })
}
