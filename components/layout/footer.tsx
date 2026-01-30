import Link from 'next/link'
import { Github, ExternalLink } from 'lucide-react'
import { CATEGORIES } from '@/lib/constants'

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-secondary">
                <span className="text-lg font-bold text-white">E</span>
              </div>
              <span className="text-lg font-semibold">ETH Skills</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Discover and share Claude Code skills for Ethereum development. Built by the community,
              for the community.
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">Categories</h3>
            <ul className="space-y-2">
              {CATEGORIES.slice(0, 4).map((category) => (
                <li key={category.value}>
                  <Link
                    href={`/categories/${category.value}`}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {category.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">Resources</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/skills"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Browse Skills
                </Link>
              </li>
              <li>
                <Link
                  href="/tips"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Tips & Prompts
                </Link>
              </li>
              <li>
                <Link
                  href="/skills/submit"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Submit a Skill
                </Link>
              </li>
              <li>
                <a
                  href="https://docs.anthropic.com/en/docs/claude-code"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Claude Code Docs
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">Community</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} ETH Skills Dashboard. Open source and community-driven.
          </p>
        </div>
      </div>
    </footer>
  )
}
