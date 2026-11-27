// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
export function hasDatabaseEnv(env: NodeJS.ProcessEnv = process.env) {
  return typeof env.POSTGRES_URL === 'string' && env.POSTGRES_URL.trim().length > 0
}
