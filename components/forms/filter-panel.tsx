'use client'

import { useCallback } from 'react'
import { useRouter, useSearchParams, usePathname } from 'next/navigation'
import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { CATEGORIES, DIFFICULTIES, POPULAR_TAGS } from '@/lib/constants'
import { cn } from '@/lib/utils'

export function FilterPanel() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const currentCategory = searchParams.get('category')
  const currentDifficulty = searchParams.get('difficulty')
  const currentTags = searchParams.get('tags')?.split(',').filter(Boolean) || []
  const currentSort = searchParams.get('sort') || 'stars'

  const createQueryString = useCallback(
    (updates: Record<string, string | null>) => {
      const params = new URLSearchParams(searchParams.toString())
      Object.entries(updates).forEach(([name, value]) => {
        if (value) {
          params.set(name, value)
        } else {
          params.delete(name)
        }
      })
      return params.toString()
    },
    [searchParams]
  )

  const updateFilter = (name: string, value: string | null) => {
    const queryString = createQueryString({ [name]: value })
    router.push(`${pathname}?${queryString}`)
  }

  const toggleTag = (tag: string) => {
    const newTags = currentTags.includes(tag)
      ? currentTags.filter((t) => t !== tag)
      : [...currentTags, tag]
    updateFilter('tags', newTags.length > 0 ? newTags.join(',') : null)
  }

  const clearFilters = () => {
    router.push(pathname)
  }

  const hasFilters = currentCategory || currentDifficulty || currentTags.length > 0

  return (
    <div className="space-y-6">
      {/* Sort */}
      <div>
        <h3 className="text-sm font-medium mb-3">Sort By</h3>
        <div className="flex flex-wrap gap-2">
          {[
            { value: 'stars', label: 'Most Stars' },
            { value: 'newest', label: 'Newest' },
            { value: 'name', label: 'Alphabetical' },
          ].map((option) => (
            <Button
              key={option.value}
              variant={currentSort === option.value ? 'default' : 'outline'}
              size="sm"
              onClick={() => updateFilter('sort', option.value)}
            >
              {option.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Category Filter */}
      <div>
        <h3 className="text-sm font-medium mb-3">Category</h3>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => (
            <Button
              key={category.value}
              variant={currentCategory === category.value ? 'default' : 'outline'}
              size="sm"
              onClick={() =>
                updateFilter('category', currentCategory === category.value ? null : category.value)
              }
            >
              <span className="mr-1">{category.icon}</span>
              {category.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Difficulty Filter */}
      <div>
        <h3 className="text-sm font-medium mb-3">Difficulty</h3>
        <div className="flex flex-wrap gap-2">
          {DIFFICULTIES.map((difficulty) => (
            <Button
              key={difficulty.value}
              variant={currentDifficulty === difficulty.value ? 'default' : 'outline'}
              size="sm"
              onClick={() =>
                updateFilter(
                  'difficulty',
                  currentDifficulty === difficulty.value ? null : difficulty.value
                )
              }
              className={cn(
                currentDifficulty !== difficulty.value && difficulty.color
              )}
            >
              {difficulty.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Tags Filter */}
      <div>
        <h3 className="text-sm font-medium mb-3">Popular Tags</h3>
        <div className="flex flex-wrap gap-2">
          {POPULAR_TAGS.slice(0, 12).map((tag) => (
            <Badge
              key={tag}
              variant={currentTags.includes(tag) ? 'default' : 'outline'}
              className="cursor-pointer"
              onClick={() => toggleTag(tag)}
            >
              {tag}
            </Badge>
          ))}
        </div>
      </div>

      {/* Clear Filters */}
      {hasFilters && (
        <Button variant="ghost" size="sm" onClick={clearFilters} className="gap-2">
          <X className="h-4 w-4" />
          Clear all filters
        </Button>
      )}
    </div>
  )
}
