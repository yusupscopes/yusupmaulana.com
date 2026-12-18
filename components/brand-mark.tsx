// The site's mark for next/og image routes (icon, apple-icon): a stroked
// "Y" on the dark site background. Drawn as SVG so it stays crisp at 16px
// and needs no font file at build time.
export const BRAND_BACKGROUND = '#09090b'

export function BrandMark({ radius = 0 }: { radius?: number | string }) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: BRAND_BACKGROUND,
        borderRadius: radius,
      }}
    >
      <svg width="64%" height="64%" viewBox="0 0 100 100">
        <path
          d="M22 16 L50 52 L78 16 M50 52 L50 86"
          fill="none"
          stroke="#fafafa"
          strokeWidth="15"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}
