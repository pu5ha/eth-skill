'use client'

import { useCallback } from 'react'
import { useRouter, useSearchParams, usePathname } from 'next/navigation'
import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { TIP_CATEGORIES } from '@/lib/constants'

export function TipFilterPanel() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const currentCategory = searchParams.get('category')
  const currentSort = searchParams.get('sort') || 'upvotes'
  const currentQuery = searchParams.get('q') || ''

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

  const clearFilters = () => {
    router.push(pathname)
  }

  const hasFilters = currentCategory || currentQuery

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-medium mb-3">Search</h3>
        <Input
          type="search"
          placeholder="Search tips..."
          value={currentQuery}
          onChange={(e) => updateFilter('q', e.target.value || null)}
        />
      </div>

      <div>
        <h3 className="text-sm font-medium mb-3">Sort By</h3>
        <div className="flex flex-wrap gap-2">
          {[
            { value: 'upvotes', label: 'Most Upvoted' },
            { value: 'newest', label: 'Newest' },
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

      <div>
        <h3 className="text-sm font-medium mb-3">Category</h3>
        <div className="flex flex-wrap gap-2">
          {TIP_CATEGORIES.map((category) => (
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

      {hasFilters && (
        <Button variant="ghost" size="sm" onClick={clearFilters} className="gap-2">
          <X className="h-4 w-4" />
          Clear all filters
        </Button>
      )}
    </div>
  )
}
