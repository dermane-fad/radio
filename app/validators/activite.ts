import { EtatActive } from '#models/activite'
import vine from '@vinejs/vine'

export const storeActiviteValidator = vine.compile(
  vine.object({
    dateHeureDebut: vine.string(),
    dateHeureFin: vine.string(),
    etat: vine.enum([
      EtatActive.PREVUE,
      EtatActive.EN_COURS,
      EtatActive.ANNULER,
      EtatActive.PASSE,
      EtatActive.REDIFFUSION,
    ]),
    nom: vine.string().trim().minLength(2),
    animateurs: vine.string().trim().minLength(2),
    potentielInvites: vine.string().trim().optional(),
    planningId: vine.number().positive(),
  })
)

export const updateActiviteValidator = vine.compile(
  vine.object({
    dateHeureDebut: vine.string().optional(),
    dateHeureFin: vine.string().optional(),
    etat: vine
      .enum([
        EtatActive.PREVUE,
        EtatActive.EN_COURS,
        EtatActive.ANNULER,
        EtatActive.PASSE,
        EtatActive.REDIFFUSION,
      ])
      .optional(),
    nom: vine.string().trim().minLength(2).optional(),
    animateurs: vine.string().trim().minLength(2).optional(),
    potentielInvites: vine.string().trim().optional(),
    planningId: vine.number().positive().optional(),
  })
)
