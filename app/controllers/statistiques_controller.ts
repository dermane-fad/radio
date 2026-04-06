import Statistique from '#models/statistique'
import { storeStatistiqueValidator, updateStatistiqueValidator } from '#validators/statistique'
import type { HttpContext } from '@adonisjs/core/http'

export default class StatistiquesController {
  async index({ response }: HttpContext) {
    const statistiques = await Statistique.query().preload('radio')
    return response.ok({ success: true, message: 'Statistiques list', data: statistiques })
  }

  async show({ params, response }: HttpContext) {
    const statistique = await Statistique.query().where('id', params.id).preload('radio').first()

    if (!statistique) {
      return response.notFound({ success: false, message: 'Statistique not found' })
    }

    return response.ok({ success: true, message: 'Statistique details', data: statistique })
  }

  async store({ request, response }: HttpContext) {
    const payload = await request.validateUsing(storeStatistiqueValidator)
    const statistique = await Statistique.create(payload)
    return response.created({ success: true, message: 'Statistique created', data: statistique })
  }

  async update({ params, request, response }: HttpContext) {
    const statistique = await Statistique.find(params.id)
    if (!statistique) {
      return response.notFound({ success: false, message: 'Statistique not found' })
    }

    const payload = await request.validateUsing(updateStatistiqueValidator)
    statistique.merge(payload)
    await statistique.save()

    return response.ok({ success: true, message: 'Statistique updated', data: statistique })
  }

  async destroy({ params, response }: HttpContext) {
    const statistique = await Statistique.find(params.id)
    if (!statistique) {
      return response.notFound({ success: false, message: 'Statistique not found' })
    }

    await statistique.delete()
    return response.ok({ success: true, message: 'Statistique deleted' })
  }
}
