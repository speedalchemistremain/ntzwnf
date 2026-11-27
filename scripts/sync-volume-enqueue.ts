// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { runCronRequest } from './cron-request.ts'

await runCronRequest('/api/sync/volume/enqueue', {
  timeoutMilliseconds: 10000,
})
