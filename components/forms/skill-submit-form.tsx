'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Loader2, Eye, Edit, Check, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Select } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CodeBlock } from '@/components/skills/code-block'
import { MarkdownRenderer } from '@/components/skills/markdown-renderer'
import { CATEGORIES, DIFFICULTIES, POPULAR_TAGS } from '@/lib/constants'
import { slugify } from '@/lib/utils'
import type { SkillFormData, Category, Difficulty } from '@/types'

const initialFormData: SkillFormData = {
  name: '',
  description: '',
  author_name: '',
  author_github: '',
  github_url: '',
  installation: '',
  usage_examples: '',
  category: 'smart-contracts',
  tags: [],
  difficulty: 'intermediate',
  compatibility: '',
  version: '',
}

export function SkillSubmitForm() {
  const router = useRouter()
  const [formData, setFormData] = useState<SkillFormData>(initialFormData)
  const [customTag, setCustomTag] = useState('')
  const [isPreview, setIsPreview] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const toggleTag = (tag: string) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.includes(tag)
        ? prev.tags.filter((t) => t !== tag)
        : [...prev.tags, tag],
    }))
  }

  const addCustomTag = () => {
    if (customTag && !formData.tags.includes(customTag)) {
      setFormData((prev) => ({
        ...prev,
        tags: [...prev.tags, customTag],
      }))
      setCustomTag('')
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/skills', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          slug: slugify(formData.name),
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to submit skill')
      }

      setSuccess(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (success) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardContent className="pt-6 text-center space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-success/20">
            <Check className="h-8 w-8 text-success" />
          </div>
          <h2 className="text-2xl font-bold">Skill Submitted!</h2>
          <p className="text-muted-foreground">
            Your skill has been submitted and is pending review by our admin team. You&apos;ll see
            it appear on the site once it&apos;s approved.
          </p>
          <div className="flex justify-center gap-4 pt-4">
            <Button onClick={() => router.push('/skills')}>Browse Skills</Button>
            <Button
              variant="outline"
              onClick={() => {
                setSuccess(false)
                setFormData(initialFormData)
              }}
            >
              Submit Another
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Toggle Preview */}
      <div className="flex justify-end">
        <Button
          type="button"
          variant="outline"
          onClick={() => setIsPreview(!isPreview)}
          className="gap-2"
        >
          {isPreview ? (
            <>
              <Edit className="h-4 w-4" />
              Edit
            </>
          ) : (
            <>
              <Eye className="h-4 w-4" />
              Preview
            </>
          )}
        </Button>
      </div>

      {isPreview ? (
        <Card>
          <CardHeader>
            <CardTitle>Preview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold">{formData.name || 'Skill Name'}</h2>
              <p className="text-muted-foreground mt-2">
                {formData.description || 'Description will appear here'}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {formData.tags.map((tag) => (
                <Badge key={tag} variant="outline">
                  {tag}
                </Badge>
              ))}
            </div>

            {formData.installation && (
              <div>
                <h3 className="font-semibold mb-2">Installation</h3>
                <CodeBlock code={formData.installation} />
              </div>
            )}

            {formData.usage_examples && (
              <div>
                <h3 className="font-semibold mb-2">Usage Examples</h3>
                <MarkdownRenderer content={formData.usage_examples} />
              </div>
            )}
          </CardContent>
        </Card>
      ) : (
        <>
          {/* Basic Info */}
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Skill Name *</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g., Solidity Optimizer"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="version">Version</Label>
                  <Input
                    id="version"
                    name="version"
                    value={formData.version}
                    onChange={handleChange}
                    placeholder="e.g., 1.0.0"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe what this skill does and when to use it..."
                  required
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="category">Category *</Label>
                  <Select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    options={CATEGORIES.map((c) => ({
                      value: c.value,
                      label: `${c.icon} ${c.label}`,
                    }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="difficulty">Difficulty</Label>
                  <Select
                    id="difficulty"
                    name="difficulty"
                    value={formData.difficulty}
                    onChange={handleChange}
                    options={DIFFICULTIES.map((d) => ({
                      value: d.value,
                      label: d.label,
                    }))}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Author Info */}
          <Card>
            <CardHeader>
              <CardTitle>Author Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="author_name">Author Name *</Label>
                  <Input
                    id="author_name"
                    name="author_name"
                    value={formData.author_name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="author_github">GitHub Username</Label>
                  <Input
                    id="author_github"
                    name="author_github"
                    value={formData.author_github}
                    onChange={handleChange}
                    placeholder="your-username"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="github_url">GitHub Repository URL</Label>
                <Input
                  id="github_url"
                  name="github_url"
                  type="url"
                  value={formData.github_url}
                  onChange={handleChange}
                  placeholder="https://github.com/username/repo"
                />
              </div>
            </CardContent>
          </Card>

          {/* Installation & Usage */}
          <Card>
            <CardHeader>
              <CardTitle>Installation & Usage</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="installation">Installation Instructions *</Label>
                <Textarea
                  id="installation"
                  name="installation"
                  value={formData.installation}
                  onChange={handleChange}
                  placeholder="npm install your-skill&#10;or paste the skill configuration..."
                  className="font-mono min-h-[150px]"
                  required
                />
                <p className="text-xs text-muted-foreground">
                  Include the command or code needed to install this skill
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="usage_examples">Usage Examples (Markdown)</Label>
                <Textarea
                  id="usage_examples"
                  name="usage_examples"
                  value={formData.usage_examples}
                  onChange={handleChange}
                  placeholder="## Example 1&#10;&#10;```solidity&#10;// Your code here&#10;```&#10;&#10;Explain the example..."
                  className="font-mono min-h-[200px]"
                />
                <p className="text-xs text-muted-foreground">
                  You can use Markdown formatting including code blocks
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="compatibility">Compatibility Notes</Label>
                <Input
                  id="compatibility"
                  name="compatibility"
                  value={formData.compatibility}
                  onChange={handleChange}
                  placeholder="e.g., Claude Code v1.0+, works best with Opus"
                />
              </div>
            </CardContent>
          </Card>

          {/* Tags */}
          <Card>
            <CardHeader>
              <CardTitle>Tags</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {POPULAR_TAGS.map((tag) => (
                  <Badge
                    key={tag}
                    variant={formData.tags.includes(tag) ? 'default' : 'outline'}
                    className="cursor-pointer"
                    onClick={() => toggleTag(tag)}
                  >
                    {tag}
                  </Badge>
                ))}
              </div>

              <div className="flex gap-2">
                <Input
                  placeholder="Add custom tag..."
                  value={customTag}
                  onChange={(e) => setCustomTag(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault()
                      addCustomTag()
                    }
                  }}
                />
                <Button type="button" variant="outline" onClick={addCustomTag}>
                  Add
                </Button>
              </div>

              {formData.tags.length > 0 && (
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Selected tags:</p>
                  <div className="flex flex-wrap gap-2">
                    {formData.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="cursor-pointer"
                        onClick={() => toggleTag(tag)}
                      >
                        {tag} ×
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </>
      )}

      {/* Error */}
      {error && (
        <div className="flex items-center gap-2 rounded-lg border border-destructive bg-destructive/10 p-4 text-destructive">
          <AlertCircle className="h-5 w-5" />
          <p>{error}</p>
        </div>
      )}

      {/* Submit */}
      <div className="flex justify-end gap-4">
        <Button type="button" variant="outline" onClick={() => router.back()}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Submitting...
            </>
          ) : (
            'Submit Skill'
          )}
        </Button>
      </div>
    </form>
  )
}
