import Auditeur from '#models/auditeur'
import Favori from '#models/favori'
import { BaseSeeder } from '@adonisjs/lucid/seeders'
import { DateTime } from 'luxon'

export default class extends BaseSeeder {
  async run() {
    const existing = await Favori.query().count('* as total')
    if (Number(existing[0].$extras.total) > 0) {
      return
    }

    const auditeurs = await Auditeur.query().orderBy('id', 'asc')
    for (const [index, auditeur] of auditeurs.entries()) {
      await Favori.create({
        auditeurId: auditeur.id,
        dateAjout: DateTime.now().minus({ days: index }),
      })
    }
  }
}
