import { ImageResponse } from 'next/og'
import { SITE_DESCRIPTION, SITE_TAGLINE } from '@/lib/constants'

export const alt = `Yusup Maulana, ${SITE_TAGLINE}`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '80px',
          background: '#09090b',
          color: '#fafafa',
        }}
      >
        <div style={{ display: 'flex', fontSize: 28, color: '#a1a1aa' }}>
          yusupmaulana.com
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ fontSize: 80, fontWeight: 600, letterSpacing: -2 }}>
            Yusup Maulana
          </div>
          <div style={{ fontSize: 40, color: '#d4d4d8' }}>{SITE_TAGLINE}</div>
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.4,
              color: '#a1a1aa',
              maxWidth: 960,
            }}
          >
            {SITE_DESCRIPTION}
          </div>
        </div>
      </div>
    ),
    { ...size },
  )
}
