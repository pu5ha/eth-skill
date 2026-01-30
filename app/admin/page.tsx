import { redirect } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Shield, Clock, CheckCircle, XCircle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { PendingSkillsTable } from '@/components/admin/pending-skills-table'
import { createClient } from '@/lib/supabase/server'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'Admin Dashboard | ETH Skills Dashboard',
}

async function getStats() {
  try {
    const supabase = await createClient()

    const [pending, approved, rejected] = await Promise.all([
      supabase.from('skills').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
      supabase.from('skills').select('*', { count: 'exact', head: true }).eq('status', 'approved'),
      supabase.from('skills').select('*', { count: 'exact', head: true }).eq('status', 'rejected'),
    ])

    return {
      pending: pending.count || 0,
      approved: approved.count || 0,
      rejected: rejected.count || 0,
    }
  } catch {
    return { pending: 0, approved: 0, rejected: 0 }
  }
}

async function getPendingSkills() {
  try {
    const supabase = await createClient()

    const { data: skills } = await supabase
      .from('skills')
      .select('*')
      .eq('status', 'pending')
      .order('created_at', { ascending: false })

    return skills || []
  } catch {
    return []
  }
}

export default async function AdminPage() {
  const supabase = await createClient()

  // Check authentication
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/')
  }

  // Check if user is admin
  const { data: profile } = await supabase
    .from('profiles')
    .select('is_admin')
    .eq('id', user.id)
    .single()

  if (!profile?.is_admin) {
    redirect('/')
  }

  const [stats, pendingSkills] = await Promise.all([getStats(), getPendingSkills()])

  return (
    <div className="container mx-auto px-4 py-8">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Home
      </Link>

      <div className="flex items-center gap-3 mb-8">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
          <Shield className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage skill submissions</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Clock className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.pending}</div>
            <p className="text-xs text-muted-foreground">Awaiting review</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Approved</CardTitle>
            <CheckCircle className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.approved}</div>
            <p className="text-xs text-muted-foreground">Published skills</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Rejected</CardTitle>
            <XCircle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.rejected}</div>
            <p className="text-xs text-muted-foreground">Not approved</p>
          </CardContent>
        </Card>
      </div>

      {/* Pending Skills */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Pending Submissions</h2>
        <PendingSkillsTable skills={pendingSkills} />
      </div>
    </div>
  )
}
