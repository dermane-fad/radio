import Radio from '#models/radio'
import { storeRadioValidator, updateRadioValidator } from '#validators/radio'
import hash from '@adonisjs/core/services/hash'
import type { HttpContext } from '@adonisjs/core/http'

export default class RadiosController {
  async index({ response }: HttpContext) {
    const radios = await Radio.query().preload('statistique')
    return response.ok({ success: true, message: 'Radios list', data: radios })
  }

  async show({ params, response }: HttpContext) {
    const radio = await Radio.query().where('id', params.id).preload('statistique').first()

    if (!radio) {
      return response.notFound({ success: false, message: 'Radio not found' })
    }

    return response.ok({ success: true, message: 'Radio details', data: radio })
  }

  async store({ request, response }: HttpContext) {
    const payload = await request.validateUsing(storeRadioValidator)

    const radio = await Radio.create({
      ...payload,
      motDePasse: await hash.make(payload.motDePasse),
    })
    return response.created({ success: true, message: 'Radio created', data: radio })
  }

  async update({ params, request, response }: HttpContext) {
    const radio = await Radio.find(params.id)
    if (!radio) {
      return response.notFound({ success: false, message: 'Radio not found' })
    }

    const payload = await request.validateUsing(updateRadioValidator)
    radio.merge({
      ...payload,
      motDePasse: payload.motDePasse ? await hash.make(payload.motDePasse) : undefined,
    })
    await radio.save()

    return response.ok({ success: true, message: 'Radio updated', data: radio })
  }

  async destroy({ params, response }: HttpContext) {
    const radio = await Radio.find(params.id)
    if (!radio) {
      return response.notFound({ success: false, message: 'Radio not found' })
    }

    await radio.delete()
    return response.ok({ success: true, message: 'Radio deleted' })
  }
}
