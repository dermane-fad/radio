import Notification from '#models/notification'
import { storeNotificationValidator, updateNotificationValidator } from '#validators/notification'
import type { HttpContext } from '@adonisjs/core/http'

export default class NotificationsController {
  async index({ response }: HttpContext) {
    const notifications = await Notification.query().preload('radio').preload('annonce')
    return response.ok({ success: true, message: 'Notifications list', data: notifications })
  }

  async show({ params, response }: HttpContext) {
    const notification = await Notification.query()
      .where('id', params.id)
      .preload('radio')
      .preload('annonce')
      .first()

    if (!notification) {
      return response.notFound({ success: false, message: 'Notification not found' })
    }

    return response.ok({ success: true, message: 'Notification details', data: notification })
  }

  async store({ request, response }: HttpContext) {
    const payload = await request.validateUsing(storeNotificationValidator)
    const notification = await Notification.create(payload)
    return response.created({ success: true, message: 'Notification created', data: notification })
  }

  async update({ params, request, response }: HttpContext) {
    const notification = await Notification.find(params.id)
    if (!notification) {
      return response.notFound({ success: false, message: 'Notification not found' })
    }

    const payload = await request.validateUsing(updateNotificationValidator)
    notification.merge(payload)
    await notification.save()

    return response.ok({ success: true, message: 'Notification updated', data: notification })
  }

  async destroy({ params, response }: HttpContext) {
    const notification = await Notification.find(params.id)
    if (!notification) {
      return response.notFound({ success: false, message: 'Notification not found' })
    }

    await notification.delete()
    return response.ok({ success: true, message: 'Notification deleted' })
  }
}
