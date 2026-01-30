import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get('category')
  const status = searchParams.get('status') || 'approved'

  const supabase = await createClient()

  let query = supabase.from('tips').select('*').eq('status', status)

  if (category) {
    query = query.eq('category', category)
  }

  query = query.order('upvote_count', { ascending: false })

  const { data: tips, error } = await query

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(tips)
}

export async function POST(request: Request) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = await request.json()

  const requiredFields = ['title', 'slug', 'description', 'prompt', 'category', 'author_name']
  for (const field of requiredFields) {
    if (!body[field]) {
      return NextResponse.json({ error: `Missing required field: ${field}` }, { status: 400 })
    }
  }

  const { data: existing } = await supabase
    .from('tips')
    .select('id')
    .eq('slug', body.slug)
    .single()

  if (existing) {
    return NextResponse.json({ error: 'A tip with this title already exists' }, { status: 400 })
  }

  const { data: tip, error } = await supabase
    .from('tips')
    .insert({
      title: body.title,
      slug: body.slug,
      description: body.description,
      prompt: body.prompt,
      category: body.category,
      tags: body.tags || [],
      author_name: body.author_name,
      author_github: body.author_github || null,
      status: 'pending',
      submitted_by: user.id,
    })
    .select()
    .single()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json(tip, { status: 201 })
}
