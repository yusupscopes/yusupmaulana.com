import type { Metadata } from 'next'
import { Home } from './home'

// Canonical lives here, not in the root layout, so blog posts don't
// point search engines at the home page.
export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

export default function Page() {
  return <Home />
}
