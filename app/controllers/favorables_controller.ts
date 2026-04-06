import Favorable from '#models/favorable'
import Favori from '#models/favori'
import User, { UserRole } from '#models/user'
import { storeFavorableValidator, updateFavorableValidator } from '#validators/favorable'
import type { HttpContext } from '@adonisjs/core/http'

export default class FavorablesController {
  private async getAuthorizedAuditeur({ auth, response }: HttpContext) {
    const authUser = auth.getUserOrFail()
    const user = await User.query().where('id', authUser.id).preload('auditeur').firstOrFail()

    if (!user.auditeur || user.role !== UserRole.AUDITEUR) {
      response.forbidden({ success: false, message: 'Acces refuse' })
      return null
    }

    return user.auditeur
  }

  async index(ctx: HttpContext) {
    const auditeur = await this.getAuthorizedAuditeur(ctx)
    if (!auditeur) {
      return
    }

    const { response } = ctx
    const favorables = await Favorable.query()
      .whereHas('favoris', (query) => {
        query.where('auditeur_id', auditeur.id)
      })
      .preload('favoris')
      .preload('radio')
    return response.ok({ success: true, message: 'Favorables list', data: favorables })
  }

  async show(ctx: HttpContext) {
    const auditeur = await this.getAuthorizedAuditeur(ctx)
    if (!auditeur) {
      return
    }

    const { params, response } = ctx
    const favorable = await Favorable.query()
      .where('id', params.id)
      .whereHas('favoris', (query) => {
        query.where('auditeur_id', auditeur.id)
      })
      .preload('favoris')
      .preload('radio')
      .first()

    if (!favorable) {
      return response.notFound({ success: false, message: 'Favorable not found' })
    }

    return response.ok({ success: true, message: 'Favorable details', data: favorable })
  }

  async store(ctx: HttpContext) {
    const auditeur = await this.getAuthorizedAuditeur(ctx)
    if (!auditeur) {
      return
    }

    const { request, response } = ctx
    const payload = await request.validateUsing(storeFavorableValidator)

    const favori = await Favori.query()
      .where('id', payload.favorisId)
      .andWhere('auditeur_id', auditeur.id)
      .first()

    if (!favori) {
      return response.forbidden({ success: false, message: 'Favori inaccessible' })
    }

    const favorable = await Favorable.create(payload)
    return response.created({ success: true, message: 'Favorable created', data: favorable })
  }

  async update(ctx: HttpContext) {
    const auditeur = await this.getAuthorizedAuditeur(ctx)
    if (!auditeur) {
      return
    }

    const { params, request, response } = ctx
    const favorable = await Favorable.query()
      .where('id', params.id)
      .whereHas('favoris', (query) => {
        query.where('auditeur_id', auditeur.id)
      })
      .first()
    if (!favorable) {
      return response.notFound({ success: false, message: 'Favorable not found' })
    }

    const payload = await request.validateUsing(updateFavorableValidator)

    if (payload.favorisId) {
      const favori = await Favori.query()
        .where('id', payload.favorisId)
        .andWhere('auditeur_id', auditeur.id)
        .first()

      if (!favori) {
        return response.forbidden({ success: false, message: 'Favori inaccessible' })
      }
    }

    favorable.merge(payload)
    await favorable.save()

    return response.ok({ success: true, message: 'Favorable updated', data: favorable })
  }

  async destroy(ctx: HttpContext) {
    const auditeur = await this.getAuthorizedAuditeur(ctx)
    if (!auditeur) {
      return
    }

    const { params, response } = ctx
    const favorable = await Favorable.query()
      .where('id', params.id)
      .whereHas('favoris', (query) => {
        query.where('auditeur_id', auditeur.id)
      })
      .first()
    if (!favorable) {
      return response.notFound({ success: false, message: 'Favorable not found' })
    }

    await favorable.delete()
    return response.ok({ success: true, message: 'Favorable deleted' })
  }
}
