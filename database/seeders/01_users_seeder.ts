import User, { UserRole } from '#models/user'
import hash from '@adonisjs/core/services/hash'
import { BaseSeeder } from '@adonisjs/lucid/seeders'
import { DateTime } from 'luxon'

export default class extends BaseSeeder {
  async run() {
    const existing = await User.query().count('* as total')
    if (Number(existing[0].$extras.total) > 0) {
      return
    }

    for (let i = 1; i <= 10; i++) {
      const role = i <= 7 ? UserRole.AUDITEUR : UserRole.EMPLOYE
      await User.create({
        nom: `Nom${i}`,
        prenom: `Prenom${i}`,
        email: `user${i}@meridien.fm`,
        motDePasse: await hash.make('UserPass123!'),
        dateInscription: DateTime.now().minus({ days: i }),
        telephone: `+2250101010${i.toString().padStart(2, '0')}`,
        role,
      })
    }
  }
}
