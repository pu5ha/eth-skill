import { redirect } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, LogIn } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { SkillSubmitForm } from '@/components/forms/skill-submit-form'
import { createClient } from '@/lib/supabase/server'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'Submit a Skill | ETH Skills Dashboard',
  description: 'Share your Ethereum Claude Code skill with the community',
}

export default async function SubmitSkillPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Link
          href="/skills"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Skills
        </Link>

        <Card className="max-w-md mx-auto">
          <CardContent className="pt-6 text-center space-y-4">
            <LogIn className="h-12 w-12 mx-auto text-muted-foreground" />
            <h1 className="text-2xl font-bold">Sign in Required</h1>
            <p className="text-muted-foreground">
              You need to sign in with GitHub to submit a skill. This helps us maintain quality
              and attribute contributions properly.
            </p>
            <form
              action={async () => {
                'use server'
                const supabase = await createClient()
                const { data } = await supabase.auth.signInWithOAuth({
                  provider: 'github',
                  options: {
                    redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/auth/callback?redirect=/skills/submit`,
                  },
                })
                if (data.url) {
                  redirect(data.url)
                }
              }}
            >
              <Button type="submit" className="gap-2">
                <LogIn className="h-4 w-4" />
                Sign in with GitHub
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Link
        href="/skills"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Skills
      </Link>

      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Submit a Skill</h1>
        <p className="text-muted-foreground">
          Share your Ethereum Claude Code skill with the community. All submissions are reviewed
          by our admin team before being published.
        </p>
      </div>

      <SkillSubmitForm />
    </div>
  )
}
