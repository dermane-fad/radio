import Favorable from '#models/favorable'
import Favori from '#models/favori'
import Radio from '#models/radio'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class extends BaseSeeder {
  async run() {
    const existing = await Favorable.query().count('* as total')
    if (Number(existing[0].$extras.total) > 0) {
      return
    }

    const favoris = await Favori.query().orderBy('id', 'asc')
    const radios = await Radio.query().orderBy('id', 'asc')

    for (const [index, favori] of favoris.entries()) {
      const firstRadio = radios[index % radios.length]
      const secondRadio = radios[(index + 1) % radios.length]

      await Favorable.create({ favorisId: favori.id, radioId: firstRadio.id })
      await Favorable.create({ favorisId: favori.id, radioId: secondRadio.id })
    }
  }
}
