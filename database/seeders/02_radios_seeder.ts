import Radio from '#models/radio'
import hash from '@adonisjs/core/services/hash'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class extends BaseSeeder {
  async run() {
    const existing = await Radio.query().count('* as total')
    if (Number(existing[0].$extras.total) > 0) {
      return
    }

    for (let i = 1; i <= 3; i++) {
      await Radio.create({
        station: `Radio Meridien ${i}`,
        localisation: `Ville ${i}`,
        frequence: `${90 + i}.0 FM`,
        url: `https://stream.radiomeridien${i}.com/live`,
        contact: `+22507000000${i}`,
        email: `radio${i}@meridien.fm`,
        motDePasse: await hash.make('RadioPass123!'),
      })
    }
  }
}
