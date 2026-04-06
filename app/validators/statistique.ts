import vine from '@vinejs/vine'

export const storeStatistiqueValidator = vine.compile(
  vine.object({
    nombreAuditeur: vine.number(),
    nombreEmission: vine.number(),
    nombreDeDemande: vine.number(),
    radioId: vine.number().positive(),
  })
)

export const updateStatistiqueValidator = vine.compile(
  vine.object({
    nombreAuditeur: vine.number().optional(),
    nombreEmission: vine.number().optional(),
    nombreDeDemande: vine.number().optional(),
    radioId: vine.number().positive().optional(),
  })
)
