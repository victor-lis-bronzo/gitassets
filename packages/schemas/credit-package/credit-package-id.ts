import { z } from 'zod'

export const creditPackageId = z.string().cuid()

export type CreditPackageIdType = z.infer<typeof creditPackageId>
