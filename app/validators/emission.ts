import vine from '@vinejs/vine'

export const storeEmissionValidator = vine.compile(
  vine.object({
    url: vine.string().trim().url(),
    enDirect: vine.boolean(),
    radioId: vine.number().positive(),
  })
)

export const updateEmissionValidator = vine.compile(
  vine.object({
    url: vine.string().trim().url().optional(),
    enDirect: vine.boolean().optional(),
    radioId: vine.number().positive().optional(),
  })
)
