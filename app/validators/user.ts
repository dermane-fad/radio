import vine from '@vinejs/vine'
import { UserRole } from '#models/user'

/**
 * Shared rules for email and password.
 */
const email = () => vine.string().email().maxLength(254)
const password = () => vine.string().minLength(8).maxLength(32)

/**
 * Validator to use when performing self-signup
 */
export const signupValidator = vine.create({
  fullName: vine.string().nullable(),
  email: email().unique({ table: 'users', column: 'email' }),
  password: password(),
  passwordConfirmation: password().sameAs('password'),
})

export const storeUserValidator = vine.compile(
  vine.object({
    nom: vine.string().trim().minLength(2),
    prenom: vine.string().trim().minLength(2),
    email: email(),
    motDePasse: password(),
    dateInscription: vine.string(),
    telephone: vine.string().trim(),
    role: vine.enum([UserRole.AUDITEUR, UserRole.EMPLOYE, UserRole.ADMIN]),
  })
)

export const updateUserValidator = vine.compile(
  vine.object({
    nom: vine.string().trim().minLength(2).optional(),
    prenom: vine.string().trim().minLength(2).optional(),
    email: email().optional(),
    motDePasse: password().optional(),
    dateInscription: vine.string().optional(),
    telephone: vine.string().trim().optional(),
    role: vine.enum([UserRole.AUDITEUR, UserRole.EMPLOYE, UserRole.ADMIN]).optional(),
  })
)

/**
 * Validator to use before validating user credentials
 * during login
 */
export const loginValidator = vine.create({
  email: email(),
  password: vine.string(),
})
