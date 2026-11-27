// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { io } from 'next/cache'

import { resolvePublicShellPrerenderMode } from '@/lib/public-shell-env'

export function shouldPrerenderPublicShell() {
  return resolvePublicShellPrerenderMode(process.env)
}

export async function deferPublicShellPrerenderIfNeeded() {
  if (shouldPrerenderPublicShell()) {
    return
  }

  await io()
}
