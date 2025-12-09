import { z } from 'zod'

export const creditPackageId = z.string().cuid()

export type CreditPackageId = z.infer<typeof creditPackageId>
