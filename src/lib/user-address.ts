// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type { User } from '@/types'

export function getUserPublicAddress(user?: User | null): string {
  return typeof user?.deposit_wallet_address === 'string' ? user.deposit_wallet_address : ''
}
