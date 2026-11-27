// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { describe, expect, it } from 'bun:test'

import { shouldUseCroppedSportsTeamLogo } from '@/lib/sports-team-logo'

describe('sportsTeamLogo', () => {
  it('uses cropped logos only for mlb, nba, and nhl', () => {
    expect(shouldUseCroppedSportsTeamLogo('mlb')).toBe(true)
    expect(shouldUseCroppedSportsTeamLogo('nba')).toBe(true)
    expect(shouldUseCroppedSportsTeamLogo('nhl')).toBe(true)
    expect(shouldUseCroppedSportsTeamLogo('soccer')).toBe(false)
  })

  it('normalizes the incoming slug', () => {
    expect(shouldUseCroppedSportsTeamLogo(' MLB ')).toBe(true)
    expect(shouldUseCroppedSportsTeamLogo(null)).toBe(false)
  })
})
