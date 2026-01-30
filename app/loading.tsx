import { Loader2 } from 'lucide-react'

export default function Loading() {
  return (
    <div className="container mx-auto px-4 py-24 text-center">
      <Loader2 className="h-12 w-12 mx-auto animate-spin text-primary" />
      <p className="mt-4 text-muted-foreground">Loading...</p>
    </div>
  )
}
