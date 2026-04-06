import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'activites'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()
      table.dateTime('date_heure_debut').notNullable()
      table.dateTime('date_heure_fin').notNullable()
      table.enu('etat', ['PREVUE', 'EN_COURS', 'ANNULER', 'PASSE', 'REDIFFUSION'], {
        useNative: true,
        enumName: 'etat_activite_enum',
        existingType: false,
      }).notNullable()
      table.string('nom').notNullable()
      table.string('animateurs').notNullable()
      table.string('potentiel_invites').nullable()
      table
        .integer('planning_id')
        .unsigned()
        .notNullable()
        .references('id')
        .inTable('plannings')
        .onDelete('CASCADE')

      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
