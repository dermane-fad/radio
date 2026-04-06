import Auditeur from '#models/auditeur'
import Favorable from '#models/favorable'
import {
  BaseModel,
  belongsTo,
  column,
  hasMany,
} from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import { DateTime } from 'luxon'

export default class Favori extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column.date({ columnName: 'date_ajout' })
  declare dateAjout: DateTime

  @column({ columnName: 'auditeur_id' })
  declare auditeurId: number

  @belongsTo(() => Auditeur)
  declare auditeur: BelongsTo<typeof Auditeur>

  @hasMany(() => Favorable)
  declare favorables: HasMany<typeof Favorable>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime | null
}
