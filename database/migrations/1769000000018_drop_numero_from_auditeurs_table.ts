import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'auditeurs'

  async up() {
    await this.db.rawQuery(`ALTER TABLE ${this.tableName} DROP COLUMN IF EXISTS numero`)
  }

  async down() {
    await this.db.rawQuery(`ALTER TABLE ${this.tableName} ADD COLUMN IF NOT EXISTS numero VARCHAR(255)`)
  }
}
