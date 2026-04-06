import Annonce from '#models/annonce'
import Emission from '#models/emission'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class extends BaseSeeder {
  async run() {
    const existing = await Annonce.query().count('* as total')
    if (Number(existing[0].$extras.total) > 0) {
      return
    }

    const emissions = await Emission.query().orderBy('id', 'asc')
    for (const [index, emission] of emissions.entries()) {
      await Annonce.create({
        emissionId: emission.id,
        titreAnnonce: `Annonce ${index + 1}`,
        contenu: `Contenu annonce ${index + 1}`,
      })
    }
  }
}
