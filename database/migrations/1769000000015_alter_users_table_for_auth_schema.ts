import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'users'

  async up() {
    const hasMotDePasse = await this.schema.hasColumn(this.tableName, 'mot_de_passe')
    if (!hasMotDePasse) {
      await this.schema.alterTable(this.tableName, (table) => {
        table.string('mot_de_passe', 255).notNullable().defaultTo('')
      })
    }

    const hasPassword = await this.schema.hasColumn(this.tableName, 'password')
    if (hasPassword) {
      // Backfill values from legacy starter auth column when present.
      await this.db.rawQuery(
        `UPDATE ${this.tableName} SET mot_de_passe = COALESCE(mot_de_passe, password) WHERE password IS NOT NULL`
      )
    }

    const hasDateInscription = await this.schema.hasColumn(this.tableName, 'date_inscription')
    if (!hasDateInscription) {
      await this.schema.alterTable(this.tableName, (table) => {
        table.date('date_inscription').notNullable().defaultTo(this.now())
      })
    }

    const hasTelephone = await this.schema.hasColumn(this.tableName, 'telephone')
    if (!hasTelephone) {
      await this.schema.alterTable(this.tableName, (table) => {
        table.string('telephone', 255).notNullable().defaultTo('')
      })
    }

    const hasRole = await this.schema.hasColumn(this.tableName, 'role')
    if (!hasRole) {
      await this.schema.alterTable(this.tableName, (table) => {
        table.string('role', 30).notNullable().defaultTo('AUDITEUR')
      })
    }
  }

  async down() {
    // Keep schema as-is on rollback to avoid data loss in user auth columns.
  }
}
