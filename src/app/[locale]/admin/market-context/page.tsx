// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { redirect } from 'next/navigation'

export const instant = false

export default async function AdminMarketContextSettingsPage({ params }: PageProps<'/[locale]/admin/market-context'>) {
  const { locale } = await params
  redirect(`/${locale}/admin/general`)
}
