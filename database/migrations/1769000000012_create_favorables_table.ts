import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'favorables'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()
      table
        .integer('favoris_id')
        .unsigned()
        .notNullable()
        .references('id')
        .inTable('favoris')
        .onDelete('CASCADE')
      table
        .integer('radio_id')
        .unsigned()
        .notNullable()
        .references('id')
        .inTable('radios')
        .onDelete('CASCADE')

      table.unique(['favoris_id', 'radio_id'])
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
