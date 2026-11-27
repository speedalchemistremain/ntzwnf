// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { runCronRequest } from './cron-request.ts'

await runCronRequest('/api/sync/events')
