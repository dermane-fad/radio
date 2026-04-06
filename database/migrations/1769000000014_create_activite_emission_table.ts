import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'activite_emission'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()
      table
        .integer('activite_id')
        .unsigned()
        .notNullable()
        .references('id')
        .inTable('activites')
        .onDelete('CASCADE')
      table
        .integer('emission_id')
        .unsigned()
        .notNullable()
        .references('id')
        .inTable('emissions')
        .onDelete('CASCADE')

      table.unique(['activite_id', 'emission_id'])
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
