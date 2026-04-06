import vine from '@vinejs/vine'

export const storeFavoriValidator = vine.compile(
  vine.object({
    dateAjout: vine.string(),
  })
)

export const updateFavoriValidator = vine.compile(
  vine.object({
    dateAjout: vine.string().optional(),
  })
)
