import Employe from '#models/employe'
import User, { UserRole } from '#models/user'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class extends BaseSeeder {
  async run() {
    const existing = await Employe.query().count('* as total')
    if (Number(existing[0].$extras.total) > 0) {
      return
    }

    const users = await User.query().where('role', UserRole.EMPLOYE).orderBy('id', 'asc')
    for (const user of users) {
      await Employe.create({
        userId: user.id,
      })
    }
  }
}
