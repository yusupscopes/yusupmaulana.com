import { defineCloudflareConfig } from '@opennextjs/cloudflare'
import staticAssetsIncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache'

// Every page is prerendered and nothing revalidates, so serve the build-time
// HTML straight from Workers static assets instead of rendering per request.
// Switch to the R2 or KV cache if a page ever needs ISR or revalidation.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
})
