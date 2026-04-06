import Auditeur from '#models/auditeur'
import { storeAuditeurValidator, updateAuditeurValidator } from '#validators/auditeur'
import type { HttpContext } from '@adonisjs/core/http'

export default class AuditeursController {
  async index({ response }: HttpContext) {
    const auditeurs = await Auditeur.query().preload('user').preload('favoris')
    return response.ok({ success: true, message: 'Auditeurs list', data: auditeurs })
  }

  async show({ params, response }: HttpContext) {
    const auditeur = await Auditeur.query()
      .where('id', params.id)
      .preload('user')
      .preload('favoris')
      .first()

    if (!auditeur) {
      return response.notFound({ success: false, message: 'Auditeur not found' })
    }

    return response.ok({ success: true, message: 'Auditeur details', data: auditeur })
  }

  async store({ request, response }: HttpContext) {
    const payload = await request.validateUsing(storeAuditeurValidator)
    const auditeur = await Auditeur.create(payload)
    return response.created({ success: true, message: 'Auditeur created', data: auditeur })
  }

  async update({ params, request, response }: HttpContext) {
    const auditeur = await Auditeur.find(params.id)
    if (!auditeur) {
      return response.notFound({ success: false, message: 'Auditeur not found' })
    }

    const payload = await request.validateUsing(updateAuditeurValidator)
    auditeur.merge(payload)
    await auditeur.save()

    return response.ok({ success: true, message: 'Auditeur updated', data: auditeur })
  }

  async destroy({ params, response }: HttpContext) {
    const auditeur = await Auditeur.find(params.id)
    if (!auditeur) {
      return response.notFound({ success: false, message: 'Auditeur not found' })
    }

    await auditeur.delete()
    return response.ok({ success: true, message: 'Auditeur deleted' })
  }
}
