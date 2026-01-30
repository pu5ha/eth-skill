import Link from 'next/link'
import { FileQuestion } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="container mx-auto px-4 py-24 text-center">
      <FileQuestion className="h-16 w-16 mx-auto text-muted-foreground mb-6" />
      <h1 className="text-4xl font-bold mb-4">Page Not Found</h1>
      <p className="text-muted-foreground mb-8 max-w-md mx-auto">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link href="/">
          <Button>Go Home</Button>
        </Link>
        <Link href="/skills">
          <Button variant="outline">Browse Skills</Button>
        </Link>
      </div>
    </div>
  )
}
