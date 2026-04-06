import Activite from '#models/activite'
import Emission from '#models/emission'
import { BaseSeeder } from '@adonisjs/lucid/seeders'
import db from '@adonisjs/lucid/services/db'

export default class extends BaseSeeder {
  async run() {
    const existing = await db.from('activite_emission').count('* as total')
    if (Number(existing[0].total) > 0) {
      return
    }

    const activites = await Activite.query().orderBy('id', 'asc')
    const emissions = await Emission.query().orderBy('id', 'asc')

    const rows = activites.map((activite, index) => ({
      activite_id: activite.id,
      emission_id: emissions[index % emissions.length].id,
      created_at: new Date(),
      updated_at: null,
    }))

    if (rows.length > 0) {
      await db.table('activite_emission').multiInsert(rows)
    }
  }
}
