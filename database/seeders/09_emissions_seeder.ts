import Emission from '#models/emission'
import Radio from '#models/radio'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class extends BaseSeeder {
  async run() {
    const existing = await Emission.query().count('* as total')
    if (Number(existing[0].$extras.total) > 0) {
      return
    }

    const radios = await Radio.query().orderBy('id', 'asc')
    for (const radio of radios) {
      for (let i = 1; i <= 3; i++) {
        await Emission.create({
          radioId: radio.id,
          url: `https://stream.radiomeridien${radio.id}.com/emission-${i}`,
          enDirect: i % 2 === 0,
        })
      }
    }
  }
}
