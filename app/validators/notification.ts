import vine from '@vinejs/vine'

export const storeNotificationValidator = vine.compile(
  vine.object({
    contenu: vine.string().trim().minLength(2),
    radioId: vine.number().positive(),
    annonceId: vine.number().positive().optional(),
  })
)

export const updateNotificationValidator = vine.compile(
  vine.object({
    contenu: vine.string().trim().minLength(2).optional(),
    radioId: vine.number().positive().optional(),
    annonceId: vine.number().positive().optional(),
  })
)
