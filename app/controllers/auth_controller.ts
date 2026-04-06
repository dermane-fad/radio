import Auditeur from '#models/auditeur'
import Employe from '#models/employe'
import User, { UserRole } from '#models/user'
import { loginValidator, registerValidator } from '#validators/auth'
import type { HttpContext } from '@adonisjs/core/http'
import db from '@adonisjs/lucid/services/db'
import { DateTime } from 'luxon'

export default class AuthController {
  async register({ request, response }: HttpContext) {
    const payload = await request.validateUsing(registerValidator)

    const trx = await db.transaction()

    try {
      const user = new User()
      user.useTransaction(trx)
      user.nom = payload.nom
      user.prenom = payload.prenom
      user.email = payload.email
      user.motDePasse = payload.motDePasse
      user.telephone = payload.telephone
      user.role = payload.role
      user.dateInscription = DateTime.now()
      await user.save()

      if (payload.role === UserRole.AUDITEUR) {
        const auditeur = new Auditeur()
        auditeur.useTransaction(trx)
        auditeur.userId = user.id
        await auditeur.save()
      }

      if (payload.role === UserRole.EMPLOYE) {
        const employe = new Employe()
        employe.useTransaction(trx)
        employe.userId = user.id
        await employe.save()
      }

      await trx.commit()

      const token = await User.accessTokens.create(user)

      const hydratedUser = await User.query()
        .where('id', user.id)
        .preload('auditeur')
        .preload('employe')
        .firstOrFail()

      return response.created({
        status: 'success',
        message: 'Inscription reussie',
        data: { user: hydratedUser, token: token.value?.release() },
      })
    } catch (error: any) {
      await trx.rollback()
      
      // Handle duplicate email constraint violation
      if (error.code === '23505' && error.constraint === 'users_email_unique') {
        return response.conflict({
          status: 'error',
          message: 'Cet email est deja enregistre',
        })
      }
      
      throw error
    }
  }

  async login({ request, response }: HttpContext) {
    const { email, motDePasse } = await request.validateUsing(loginValidator)

    let user: User
    try {
      user = await User.verifyCredentials(email, motDePasse)
    } catch {
      return response.unauthorized({ status: 'error', message: 'Non autorise' })
    }

    const token = await User.accessTokens.create(user)
    return response.ok({
      status: 'success',
      message: 'Connexion reussie',
      data: { user, token: token.value?.release() },
    })
  }

  async logout({ auth, response }: HttpContext) {
    const user = auth.getUserOrFail()

    if (user.currentAccessToken) {
      await User.accessTokens.delete(user, user.currentAccessToken.identifier)
    }

    return response.ok({ status: 'success', message: 'Deconnexion reussie' })
  }

  async me({ auth, response }: HttpContext) {
    const authUser = auth.getUserOrFail()
    const user = await User.query()
      .where('id', authUser.id)
      .preload('auditeur')
      .preload('employe')
      .firstOrFail()

    return response.ok({
      status: 'success',
      message: 'Utilisateur connecte',
      data: user,
    })
  }
}
