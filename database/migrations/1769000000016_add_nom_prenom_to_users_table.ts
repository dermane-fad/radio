import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'users'

  async up() {
    await this.db.rawQuery(
      `ALTER TABLE ${this.tableName} ADD COLUMN IF NOT EXISTS nom VARCHAR(255) NOT NULL DEFAULT ''`
    )

    await this.db.rawQuery(
      `ALTER TABLE ${this.tableName} ADD COLUMN IF NOT EXISTS prenom VARCHAR(255) NOT NULL DEFAULT ''`
    )

    await this.db.rawQuery(`
      DO $$
      BEGIN
        IF EXISTS (
          SELECT 1
          FROM information_schema.columns
          WHERE table_name = '${this.tableName}'
            AND column_name = 'full_name'
        ) THEN
          UPDATE ${this.tableName}
          SET nom = COALESCE(NULLIF(split_part(full_name, ' ', 1), ''), nom),
              prenom = COALESCE(NULLIF(substring(full_name from position(' ' in full_name) + 1), ''), prenom)
          WHERE full_name IS NOT NULL;
        END IF;
      END
      $$;
    `)
  }

  async down() {
    // Keep schema as-is on rollback to avoid user data loss.
  }
}
