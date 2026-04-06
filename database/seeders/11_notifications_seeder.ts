import Annonce from '#models/annonce'
import Notification from '#models/notification'
import Radio from '#models/radio'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class extends BaseSeeder {
  async run() {
    const existing = await Notification.query().count('* as total')
    if (Number(existing[0].$extras.total) > 0) {
      return
    }

    const radios = await Radio.query().orderBy('id', 'asc')
    const annonces = await Annonce.query().orderBy('id', 'asc')

    for (const [index, radio] of radios.entries()) {
      await Notification.create({
        radioId: radio.id,
        annonceId: annonces[index]?.id ?? null,
        contenu: `Notification radio ${radio.station}`,
      })
    }
  }
}
