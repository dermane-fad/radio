import Annonce from '#models/annonce'
import { storeAnnonceValidator, updateAnnonceValidator } from '#validators/annonce'
import type { HttpContext } from '@adonisjs/core/http'

export default class AnnoncesController {
  async index({ response }: HttpContext) {
    const annonces = await Annonce.query().preload('emission').preload('notification')
    return response.ok({ success: true, message: 'Annonces list', data: annonces })
  }

  async show({ params, response }: HttpContext) {
    const annonce = await Annonce.query()
      .where('id', params.id)
      .preload('emission')
      .preload('notification')
      .first()

    if (!annonce) {
      return response.notFound({ success: false, message: 'Annonce not found' })
    }

    return response.ok({ success: true, message: 'Annonce details', data: annonce })
  }

  async store({ request, response }: HttpContext) {
    const payload = await request.validateUsing(storeAnnonceValidator)
    const annonce = await Annonce.create(payload)
    return response.created({ success: true, message: 'Annonce created', data: annonce })
  }

  async update({ params, request, response }: HttpContext) {
    const annonce = await Annonce.find(params.id)
    if (!annonce) {
      return response.notFound({ success: false, message: 'Annonce not found' })
    }

    const payload = await request.validateUsing(updateAnnonceValidator)
    annonce.merge(payload)
    await annonce.save()

    return response.ok({ success: true, message: 'Annonce updated', data: annonce })
  }

  async destroy({ params, response }: HttpContext) {
    const annonce = await Annonce.find(params.id)
    if (!annonce) {
      return response.notFound({ success: false, message: 'Annonce not found' })
    }

    await annonce.delete()
    return response.ok({ success: true, message: 'Annonce deleted' })
  }
}
