import vine from '@vinejs/vine'

export const storeAuditeurValidator = vine.compile(
  vine.object({
    userId: vine.number().positive(),
  })
)

export const updateAuditeurValidator = vine.compile(
  vine.object({
    userId: vine.number().positive().optional(),
  })
)
