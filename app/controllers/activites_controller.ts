import Activite from '#models/activite'
import { storeActiviteValidator, updateActiviteValidator } from '#validators/activite'
import type { HttpContext } from '@adonisjs/core/http'
import { DateTime } from 'luxon'

export default class ActivitesController {
  async index({ response }: HttpContext) {
    const activites = await Activite.query().preload('planning').preload('emissions')
    return response.ok({ success: true, message: 'Activites list', data: activites })
  }

  async show({ params, response }: HttpContext) {
    const activite = await Activite.query()
      .where('id', params.id)
      .preload('planning')
      .preload('emissions')
      .first()

    if (!activite) {
      return response.notFound({ success: false, message: 'Activite not found' })
    }

    return response.ok({ success: true, message: 'Activite details', data: activite })
  }

  async store({ request, response }: HttpContext) {
    const payload = await request.validateUsing(storeActiviteValidator)
    const createPayload = {
      ...payload,
      dateHeureDebut: DateTime.fromISO(payload.dateHeureDebut),
      dateHeureFin: DateTime.fromISO(payload.dateHeureFin),
    }

    const activite = await Activite.create(createPayload)
    return response.created({ success: true, message: 'Activite created', data: activite })
  }

  async update({ params, request, response }: HttpContext) {
    const activite = await Activite.find(params.id)
    if (!activite) {
      return response.notFound({ success: false, message: 'Activite not found' })
    }

    const payload = await request.validateUsing(updateActiviteValidator)
    const updatePayload = {
      ...payload,
      dateHeureDebut: payload.dateHeureDebut ? DateTime.fromISO(payload.dateHeureDebut) : undefined,
      dateHeureFin: payload.dateHeureFin ? DateTime.fromISO(payload.dateHeureFin) : undefined,
    }
    activite.merge(updatePayload)
    await activite.save()

    return response.ok({ success: true, message: 'Activite updated', data: activite })
  }

  async destroy({ params, response }: HttpContext) {
    const activite = await Activite.find(params.id)
    if (!activite) {
      return response.notFound({ success: false, message: 'Activite not found' })
    }

    await activite.delete()
    return response.ok({ success: true, message: 'Activite deleted' })
  }
}
