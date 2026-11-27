// free signals: https://194-242-56-10.sslip.io/m/gh
'use cache'

import type { Metadata } from 'next'

import { getExtracted } from 'next-intl/server'

import type { SupportedLocale } from '@/i18n/locales'

import { redirect } from '@/i18n/navigation'
import { SportsMenuRepository } from '@/lib/db/queries/sports-menu'

export async function generateMetadata(): Promise<Metadata> {
  const t = await getExtracted()

  return { title: t('Esports') }
}

export default async function EsportsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const { data: landingHref } = await SportsMenuRepository.getLandingHref('esports')

  redirect({
    href: landingHref?.trim() || '/esports/live',
    locale: locale as SupportedLocale,
  })
}
