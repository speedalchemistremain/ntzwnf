// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { Metadata } from 'next'

import { getExtracted } from 'next-intl/server'

import SportsFeedPageContent from '@/app/[locale]/(platform)/sports/_components/SportsFeedPageContent'

export async function generateMetadata(): Promise<Metadata> {
  const t = await getExtracted()

  return { title: t('Esports Upcoming') }
}

export default async function EsportsSoonPage() {
  const t = await getExtracted()

  return (
    <SportsFeedPageContent
      sportSlug="soon"
      sportTitle={t('Upcoming Esports Games')}
      pageMode="soon"
      vertical="esports"
    />
  )
}
