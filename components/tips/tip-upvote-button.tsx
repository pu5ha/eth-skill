'use client'

import { useState } from 'react'
import { ArrowUp, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/client'
import { cn } from '@/lib/utils'

interface TipUpvoteButtonProps {
  tipId: string
  initialCount: number
  initialUpvoted: boolean
  userId?: string
}

export function TipUpvoteButton({
  tipId,
  initialCount,
  initialUpvoted,
  userId,
}: TipUpvoteButtonProps) {
  const [count, setCount] = useState(initialCount)
  const [upvoted, setUpvoted] = useState(initialUpvoted)
  const [loading, setLoading] = useState(false)
  const supabase = createClient()

  const handleUpvote = async () => {
    if (!userId) {
      await supabase.auth.signInWithOAuth({
        provider: 'github',
        options: {
          redirectTo: `${window.location.origin}/auth/callback?redirect=${window.location.pathname}`,
        },
      })
      return
    }

    setLoading(true)

    try {
      if (upvoted) {
        await supabase.from('tip_upvotes').delete().match({ user_id: userId, tip_id: tipId })
        setCount((c) => c - 1)
        setUpvoted(false)
      } else {
        await supabase.from('tip_upvotes').insert({ user_id: userId, tip_id: tipId })
        setCount((c) => c + 1)
        setUpvoted(true)
      }
    } catch (error) {
      console.error('Error toggling upvote:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Button
      variant={upvoted ? 'default' : 'outline'}
      size="lg"
      onClick={handleUpvote}
      disabled={loading}
      className={cn('gap-2', upvoted && 'bg-primary hover:bg-primary/90')}
    >
      {loading ? (
        <Loader2 className="h-5 w-5 animate-spin" />
      ) : (
        <ArrowUp className={cn('h-5 w-5', upvoted && 'fill-current')} />
      )}
      <span className="font-semibold">{count}</span>
    </Button>
  )
}
