import Radio from '#models/radio'
import Statistique from '#models/statistique'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class extends BaseSeeder {
  async run() {
    const existing = await Statistique.query().count('* as total')
    if (Number(existing[0].$extras.total) > 0) {
      return
    }

    const radios = await Radio.query().orderBy('id', 'asc')
    for (const [index, radio] of radios.entries()) {
      await Statistique.create({
        radioId: radio.id,
        nombreAuditeur: (index + 1) * 100,
        nombreEmission: 3,
        nombreDeDemande: (index + 1) * 10,
      })
    }
  }
}
