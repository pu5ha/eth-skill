export type Category =
  | 'smart-contracts'
  | 'defi'
  | 'nfts'
  | 'security'
  | 'testing'
  | 'deployment'

export type Difficulty = 'beginner' | 'intermediate' | 'advanced'

export type SkillStatus = 'pending' | 'approved' | 'rejected'

export type TipStatus = 'pending' | 'approved' | 'rejected'

export type TipCategory =
  | 'homepage'
  | 'code-review'
  | 'debugging'
  | 'architecture'
  | 'refactoring'
  | 'testing'
  | 'security'
  | 'documentation'
  | 'performance'
  | 'general'

export interface Profile {
  id: string
  username: string | null
  avatar_url: string | null
  is_admin: boolean
  created_at: string
}

export interface Skill {
  id: string
  name: string
  slug: string
  description: string
  author_name: string
  author_github: string | null
  github_url: string | null
  installation: string
  usage_examples: string | null
  category: Category
  tags: string[]
  difficulty: Difficulty | null
  compatibility: string | null
  version: string | null
  status: SkillStatus
  submitted_by: string | null
  created_at: string
  updated_at: string
  upvote_count: number
  github_stars: number
  stars_updated_at: string | null
}

export interface Upvote {
  id: string
  user_id: string
  skill_id: string
  created_at: string
}

export interface SkillWithProfile extends Skill {
  profiles?: Profile | null
  user_has_upvoted?: boolean
}

export interface SkillFormData {
  name: string
  description: string
  author_name: string
  author_github: string
  github_url: string
  installation: string
  usage_examples: string
  category: Category
  tags: string[]
  difficulty: Difficulty
  compatibility: string
  version: string
}

export interface Tip {
  id: string
  title: string
  slug: string
  description: string
  prompt: string
  category: TipCategory
  tags: string[]
  author_name: string
  author_github: string | null
  submitted_by: string | null
  status: TipStatus
  upvote_count: number
  created_at: string
  updated_at: string
}

export interface TipUpvote {
  id: string
  user_id: string
  tip_id: string
  created_at: string
}

export interface TipWithProfile extends Tip {
  profiles?: Profile | null
  user_has_upvoted?: boolean
}

export interface TipFormData {
  title: string
  description: string
  prompt: string
  category: TipCategory
  tags: string[]
  author_name: string
  author_github: string
}
