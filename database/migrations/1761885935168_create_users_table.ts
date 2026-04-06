import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'users'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()
      table.string('nom').notNullable()
      table.string('prenom').notNullable()
      table.string('email', 254).notNullable().unique()
      table.string('mot_de_passe').notNullable()
      table.date('date_inscription').notNullable()
      table.string('telephone').notNullable()
      table.enu('role', ['AUDITEUR', 'EMPLOYE', 'ADMIN'], {
        useNative: true,
        enumName: 'user_role_enum',
        existingType: false,
      }).notNullable().defaultTo('AUDITEUR')

      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
