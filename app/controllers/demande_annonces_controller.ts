import DemandeAnnonce from '#models/demande_annonce'
import { storeDemandeAnnonceValidator, updateDemandeAnnonceValidator } from '#validators/demande_annonce'
import type { HttpContext } from '@adonisjs/core/http'
import db from '@adonisjs/lucid/services/db'

export default class DemandeAnnoncesController {
  async index({ auth, response }: HttpContext) {
    const user = auth.getUserOrFail()
    const demandes = await DemandeAnnonce.query()
      .where('user_id', user.id)
      .preload('user')
      .preload('radio')
    return response.ok({ success: true, message: 'Demande annonces list', data: demandes })
  }

  async show({ auth, params, response }: HttpContext) {
    const user = auth.getUserOrFail()
    const demande = await DemandeAnnonce.query()
      .where('id', params.id)
      .andWhere('user_id', user.id)
      .preload('user')
      .preload('radio')
      .first()

    if (!demande) {
      return response.notFound({ success: false, message: 'Demande annonce not found' })
    }

    return response.ok({ success: true, message: 'Demande annonce details', data: demande })
  }

  async store({ auth, request, response }: HttpContext) {
    const payload = await request.validateUsing(storeDemandeAnnonceValidator)
    const user = auth.getUserOrFail()
    const trx = await db.transaction()

    try {
      const demande = new DemandeAnnonce()
      demande.useTransaction(trx)
      demande.merge({ ...payload, userId: user.id })
      await demande.save()

      await trx.commit()
      return response.created({ success: true, message: 'Demande annonce created', data: demande })
    } catch (error) {
      await trx.rollback()
      throw error
    }
  }

  async update({ auth, params, request, response }: HttpContext) {
    const user = auth.getUserOrFail()
    const demande = await DemandeAnnonce.query()
      .where('id', params.id)
      .andWhere('user_id', user.id)
      .first()
    if (!demande) {
      return response.notFound({ success: false, message: 'Demande annonce not found' })
    }

    const payload = await request.validateUsing(updateDemandeAnnonceValidator)
    demande.merge(payload)
    await demande.save()

    return response.ok({ success: true, message: 'Demande annonce updated', data: demande })
  }

  async destroy({ auth, params, response }: HttpContext) {
    const user = auth.getUserOrFail()
    const demande = await DemandeAnnonce.query()
      .where('id', params.id)
      .andWhere('user_id', user.id)
      .first()
    if (!demande) {
      return response.notFound({ success: false, message: 'Demande annonce not found' })
    }

    await demande.delete()
    return response.ok({ success: true, message: 'Demande annonce deleted' })
  }
}
