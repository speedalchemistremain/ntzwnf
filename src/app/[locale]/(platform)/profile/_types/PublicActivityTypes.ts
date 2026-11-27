// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { ActivityOrder } from '@/types'

export type ActivityTypeFilter = 'all' | 'trades' | 'buy' | 'merge' | 'redeem'
export type ActivitySort = 'newest' | 'oldest' | 'value' | 'shares'
export type ActivityVariant =
  | 'split'
  | 'merge'
  | 'redeem'
  | 'loss'
  | 'convert'
  | 'deposit'
  | 'withdraw'
  | 'resolution_bond'
  | 'resolution_reward'
  | 'liquidity_reward'
  | 'maker_rebate'
  | 'sell'
  | 'buy'
  | 'trade'

export interface PublicActivityRowProps {
  activity: ActivityOrder
}
