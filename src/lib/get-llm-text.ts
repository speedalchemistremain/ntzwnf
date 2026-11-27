// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type { InferPageType } from 'fumadocs-core/source'

import type { source } from '@/lib/source'

export async function getLLMText(page: InferPageType<typeof source>) {
  const processed = await page.data.getText('processed')

  return `# ${page.data.title} (${page.url})\n\n${processed}`
}
