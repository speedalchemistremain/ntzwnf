// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
'use client'

import { createContext, use } from 'react'

import type { PublicRuntimeConfig } from '@/lib/public-runtime-config.shared'

import { defaultPublicRuntimeConfig } from '@/lib/public-runtime-config.shared'

export const PublicRuntimeConfigContext = createContext<PublicRuntimeConfig>(defaultPublicRuntimeConfig)

export function usePublicRuntimeConfig() {
  return use(PublicRuntimeConfigContext)
}
