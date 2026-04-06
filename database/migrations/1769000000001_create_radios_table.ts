import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'radios'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()
      table.string('station').notNullable()
      table.string('localisation').notNullable()
      table.string('frequence').notNullable()
      table.string('url').notNullable()
      table.string('contact').notNullable()
      table.string('email', 254).notNullable().unique()
      table.string('mot_de_passe').notNullable()
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
