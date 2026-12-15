'use client'
import { TextEffect } from '@/components/ui/text-effect'
import Link from 'next/link'
import { SITE_TAGLINE } from '@/lib/constants'

export function Header() {
  return (
    <header className="mb-8 flex items-center justify-between">
      <div>
        <Link href="/" className="font-medium text-black dark:text-white">
          Yusup Maulana
        </Link>
        <TextEffect
          as="p"
          preset="fade"
          per="char"
          className="text-zinc-600 dark:text-zinc-500"
          delay={0.5}
        >
          {SITE_TAGLINE}
        </TextEffect>
      </div>
    </header>
  )
}
