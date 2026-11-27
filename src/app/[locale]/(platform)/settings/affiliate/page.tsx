// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { SupportedLocale } from '@/i18n/locales'

import { redirect } from '@/i18n/navigation'

export default async function AffiliateSettingsRedirect({ params }: PageProps<'/[locale]/settings/affiliate'>) {
  const { locale } = await params
  redirect({ href: '/settings/rewards', locale: locale as SupportedLocale })
}
