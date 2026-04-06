import vine from '@vinejs/vine'

export const storeEmployeValidator = vine.compile(
  vine.object({
    userId: vine.number().positive(),
  })
)

export const updateEmployeValidator = vine.compile(
  vine.object({
    userId: vine.number().positive().optional(),
  })
)
