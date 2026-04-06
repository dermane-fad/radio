import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'notifications'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()
      table.text('contenu').notNullable()
      table
        .integer('radio_id')
        .unsigned()
        .notNullable()
        .references('id')
        .inTable('radios')
        .onDelete('CASCADE')
      table
        .integer('annonce_id')
        .unsigned()
        .nullable()
        .references('id')
        .inTable('annonces')
        .onDelete('CASCADE')

      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
