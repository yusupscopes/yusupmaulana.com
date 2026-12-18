'use client'
import { TextEffect } from '@/components/ui/text-effect'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { SITE_TAGLINE } from '@/lib/constants'

export function Header() {
  const NameTag = usePathname() === '/' ? 'h1' : 'div'

  return (
    <header className="mb-8 flex items-center justify-between">
      <div>
        {/* The home page's h1. Blog posts bring their own h1 from the MDX title. */}
        <NameTag className="font-medium">
          <Link href="/" className="text-black dark:text-white">
            Yusup Maulana
          </Link>
        </NameTag>
        <TextEffect
          as="p"
          preset="fade"
          per="char"
          className="text-zinc-600 dark:text-zinc-400"
          delay={0.5}
        >
          {SITE_TAGLINE}
        </TextEffect>
      </div>
    </header>
  )
}
