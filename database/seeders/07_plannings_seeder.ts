import Employe from '#models/employe'
import Planning from '#models/planning'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class extends BaseSeeder {
  async run() {
    const existing = await Planning.query().count('* as total')
    if (Number(existing[0].$extras.total) > 0) {
      return
    }

    const employes = await Employe.query().orderBy('id', 'asc')
    for (const [index, employe] of employes.entries()) {
      await Planning.create({
        employeId: employe.id,
        attribute: `Planning Employe ${index + 1}`,
      })
    }
  }
}
