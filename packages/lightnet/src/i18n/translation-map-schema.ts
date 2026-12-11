import { z } from "astro/zod"

export const translationMapSchema = z
  .record(z.string(), z.string().nonempty())
  .refine((value) => Object.keys(value).length > 0, {
    message: "Inline translations must contain at least one entry",
  })
