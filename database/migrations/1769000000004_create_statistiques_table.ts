import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'statistiques'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()
      table.integer('nombre_auditeur').notNullable().defaultTo(0)
      table.integer('nombre_emission').notNullable().defaultTo(0)
      table.integer('nombre_de_demande').notNullable().defaultTo(0)
      table
        .integer('radio_id')
        .unsigned()
        .notNullable()
        .references('id')
        .inTable('radios')
        .onDelete('CASCADE')
        .unique()

      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
