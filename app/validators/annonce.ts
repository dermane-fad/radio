import vine from '@vinejs/vine'

export const storeAnnonceValidator = vine.compile(
  vine.object({
    titreAnnonce: vine.string().trim().minLength(2),
    contenu: vine.string().trim().minLength(2),
    emissionId: vine.number().positive(),
  })
)

export const updateAnnonceValidator = vine.compile(
  vine.object({
    titreAnnonce: vine.string().trim().minLength(2).optional(),
    contenu: vine.string().trim().minLength(2).optional(),
    emissionId: vine.number().positive().optional(),
  })
)
