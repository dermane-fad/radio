import Favori from '#models/favori'
import User, { UserRole } from '#models/user'
import { storeFavoriValidator, updateFavoriValidator } from '#validators/favori'
import type { HttpContext } from '@adonisjs/core/http'
import { DateTime } from 'luxon'

export default class FavorisController {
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
    const favoris = await Favori.query()
      .where('auditeur_id', auditeur.id)
      .preload('auditeur')
      .preload('favorables')
    return response.ok({ success: true, message: 'Favoris list', data: favoris })
  }

  async show(ctx: HttpContext) {
    const auditeur = await this.getAuthorizedAuditeur(ctx)
    if (!auditeur) {
      return
    }

    const { params, response } = ctx
    const favori = await Favori.query()
      .where('id', params.id)
      .andWhere('auditeur_id', auditeur.id)
      .preload('auditeur')
      .preload('favorables')
      .first()

    if (!favori) {
      return response.notFound({ success: false, message: 'Favori not found' })
    }

    return response.ok({ success: true, message: 'Favori details', data: favori })
  }

  async store(ctx: HttpContext) {
    const auditeur = await this.getAuthorizedAuditeur(ctx)
    if (!auditeur) {
      return
    }

    const { request, response } = ctx
    const payload = await request.validateUsing(storeFavoriValidator)
    const createPayload = {
      ...payload,
      dateAjout: DateTime.fromISO(payload.dateAjout),
      auditeurId: auditeur.id,
    }
    const favori = await Favori.create(createPayload)
    return response.created({ success: true, message: 'Favori created', data: favori })
  }

  async update(ctx: HttpContext) {
    const auditeur = await this.getAuthorizedAuditeur(ctx)
    if (!auditeur) {
      return
    }

    const { params, request, response } = ctx
    const favori = await Favori.query()
      .where('id', params.id)
      .andWhere('auditeur_id', auditeur.id)
      .first()
    if (!favori) {
      return response.notFound({ success: false, message: 'Favori not found' })
    }

    const payload = await request.validateUsing(updateFavoriValidator)
    const updatePayload = {
      ...payload,
      dateAjout: payload.dateAjout ? DateTime.fromISO(payload.dateAjout) : undefined,
    }
    favori.merge(updatePayload)
    await favori.save()

    return response.ok({ success: true, message: 'Favori updated', data: favori })
  }

  async destroy(ctx: HttpContext) {
    const auditeur = await this.getAuthorizedAuditeur(ctx)
    if (!auditeur) {
      return
    }

    const { params, response } = ctx
    const favori = await Favori.query()
      .where('id', params.id)
      .andWhere('auditeur_id', auditeur.id)
      .first()
    if (!favori) {
      return response.notFound({ success: false, message: 'Favori not found' })
    }

    await favori.delete()
    return response.ok({ success: true, message: 'Favori deleted' })
  }
}
