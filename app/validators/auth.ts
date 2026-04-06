import { UserRole } from '#models/user'
import vine from '@vinejs/vine'

export const registerValidator = vine.compile(
  vine.object({
    nom: vine.string().trim().minLength(2),
    prenom: vine.string().trim().minLength(2),
    email: vine.string().trim().email(),
    motDePasse: vine.string().minLength(8),
    telephone: vine.string().trim(),
    role: vine.enum([UserRole.AUDITEUR, UserRole.EMPLOYE]),
  })
)

export const loginValidator = vine.compile(
  vine.object({
    email: vine.string().trim().email(),
    motDePasse: vine.string().minLength(8),
  })
)
