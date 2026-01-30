import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id: skillId } = await params
  const supabase = await createClient()

  // Check authentication
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  // Check if already upvoted
  const { data: existingUpvote } = await supabase
    .from('upvotes')
    .select('id')
    .eq('user_id', user.id)
    .eq('skill_id', skillId)
    .single()

  if (existingUpvote) {
    return NextResponse.json({ error: 'Already upvoted' }, { status: 400 })
  }

  // Create upvote
  const { error } = await supabase.from('upvotes').insert({
    user_id: user.id,
    skill_id: skillId,
  })

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ success: true })
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id: skillId } = await params
  const supabase = await createClient()

  // Check authentication
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { error } = await supabase
    .from('upvotes')
    .delete()
    .eq('user_id', user.id)
    .eq('skill_id', skillId)

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ success: true })
}
