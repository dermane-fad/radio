import vine from '@vinejs/vine'

export const storeRadioValidator = vine.compile(
  vine.object({
    station: vine.string().trim().minLength(2),
    localisation: vine.string().trim().minLength(2),
    frequence: vine.string().trim().minLength(2),
    url: vine.string().trim().url(),
    contact: vine.string().trim().minLength(2),
    email: vine.string().trim().email(),
    motDePasse: vine.string().minLength(8),
  })
)

export const updateRadioValidator = vine.compile(
  vine.object({
    station: vine.string().trim().minLength(2).optional(),
    localisation: vine.string().trim().minLength(2).optional(),
    frequence: vine.string().trim().minLength(2).optional(),
    url: vine.string().trim().url().optional(),
    contact: vine.string().trim().minLength(2).optional(),
    email: vine.string().trim().email().optional(),
    motDePasse: vine.string().minLength(8).optional(),
  })
)
