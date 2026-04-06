import vine from '@vinejs/vine'

export const storeFavorableValidator = vine.compile(
  vine.object({
    favorisId: vine.number().positive(),
    radioId: vine.number().positive(),
  })
)

export const updateFavorableValidator = vine.compile(
  vine.object({
    favorisId: vine.number().positive().optional(),
    radioId: vine.number().positive().optional(),
  })
)
