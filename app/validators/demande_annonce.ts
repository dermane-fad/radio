import vine from '@vinejs/vine'

export const storeDemandeAnnonceValidator = vine.compile(
  vine.object({
    nom: vine.string().trim().minLength(2),
    prenom: vine.string().trim().minLength(2),
    contenu: vine.string().trim().minLength(2),
    reference: vine.string().trim().minLength(2),
    radioId: vine.number().positive(),
  })
)

export const updateDemandeAnnonceValidator = vine.compile(
  vine.object({
    nom: vine.string().trim().minLength(2).optional(),
    prenom: vine.string().trim().minLength(2).optional(),
    contenu: vine.string().trim().minLength(2).optional(),
    reference: vine.string().trim().minLength(2).optional(),
    radioId: vine.number().positive().optional(),
  })
)
