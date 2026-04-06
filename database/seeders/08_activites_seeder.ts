import Activite, { EtatActive } from '#models/activite'
import Planning from '#models/planning'
import { BaseSeeder } from '@adonisjs/lucid/seeders'
import { DateTime } from 'luxon'

export default class extends BaseSeeder {
  async run() {
    const existing = await Activite.query().count('* as total')
    if (Number(existing[0].$extras.total) > 0) {
      return
    }

    const plannings = await Planning.query().orderBy('id', 'asc')
    for (const [planningIndex, planning] of plannings.entries()) {
      for (let i = 1; i <= 3; i++) {
        await Activite.create({
          planningId: planning.id,
          dateHeureDebut: DateTime.now().plus({ days: i + planningIndex }),
          dateHeureFin: DateTime.now().plus({ days: i + planningIndex, hours: 2 }),
          etat: i % 2 === 0 ? EtatActive.PREVUE : EtatActive.REDIFFUSION,
          nom: `Activite ${i} Planning ${planning.id}`,
          animateurs: `Animateur ${i}`,
          potentielInvites: `Invite ${i}`,
        })
      }
    }
  }
}
