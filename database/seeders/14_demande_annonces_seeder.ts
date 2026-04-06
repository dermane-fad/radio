import DemandeAnnonce from '#models/demande_annonce'
import Radio from '#models/radio'
import User from '#models/user'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class extends BaseSeeder {
  async run() {
    const existing = await DemandeAnnonce.query().count('* as total')
    if (Number(existing[0].$extras.total) > 0) {
      return
    }

    const users = await User.query().orderBy('id', 'asc')
    const radios = await Radio.query().orderBy('id', 'asc')

    if (users.length === 0 || radios.length === 0) {
      return
    }

    for (let i = 0; i < 8; i++) {
      const user = users[i % users.length]
      const radio = radios[i % radios.length]

      await DemandeAnnonce.create({
        nom: user.nom,
        prenom: user.prenom,
        contenu: `Demande annonce ${i + 1}`,
        reference: `REF-DA-${1000 + i}`,
        userId: user.id,
        radioId: radio.id,
      })
    }
  }
}
