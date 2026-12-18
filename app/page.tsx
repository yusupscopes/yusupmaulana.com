import type { Metadata } from 'next'
import { Home } from './home'
import { EMAIL, SOCIAL_LINKS, WORK_EXPERIENCE } from './data'
import { SITE_DESCRIPTION, SITE_TAGLINE, WEBSITE_URL } from '@/lib/constants'

// Canonical lives here, not in the root layout, so blog posts don't
// point search engines at the home page.
export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

const currentJob = WORK_EXPERIENCE[0]

// Tells search engines who this site belongs to, so searches for the name can
// connect to this page and the linked profiles.
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: WEBSITE_URL,
  mainEntity: {
    '@type': 'Person',
    '@id': `${WEBSITE_URL}/#person`,
    name: 'Yusup Maulana',
    url: WEBSITE_URL,
    jobTitle: SITE_TAGLINE,
    description: SITE_DESCRIPTION,
    email: `mailto:${EMAIL}`,
    worksFor: {
      '@type': 'Organization',
      name: currentJob.company,
      url: currentJob.link,
    },
    sameAs: SOCIAL_LINKS.map((social) => social.link),
  },
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <Home />
    </>
  )
}
