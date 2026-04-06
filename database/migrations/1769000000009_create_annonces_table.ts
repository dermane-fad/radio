import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'annonces'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()
      table.string('titre_annonce').notNullable()
      table.text('contenu').notNullable()
      table
        .integer('emission_id')
        .unsigned()
        .notNullable()
        .references('id')
        .inTable('emissions')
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
