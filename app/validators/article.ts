import vine from '@vinejs/vine'

export const storeArticleValidator = vine.compile(
  vine.object({
    titreArticle: vine.string().trim().minLength(2),
    contenu: vine.string().trim().minLength(2),
    radioId: vine.number().positive(),
  })
)

export const updateArticleValidator = vine.compile(
  vine.object({
    titreArticle: vine.string().trim().minLength(2).optional(),
    contenu: vine.string().trim().minLength(2).optional(),
    radioId: vine.number().positive().optional(),
  })
)
