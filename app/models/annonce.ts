import Emission from '#models/emission'
import Notification from '#models/notification'
import {
  BaseModel,
  belongsTo,
  column,
  hasOne,
} from '@adonisjs/lucid/orm'
import type { BelongsTo, HasOne } from '@adonisjs/lucid/types/relations'
import { DateTime } from 'luxon'

export default class Annonce extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column({ columnName: 'titre_annonce' })
  declare titreAnnonce: string

  @column()
  declare contenu: string

  @column({ columnName: 'emission_id' })
  declare emissionId: number

  @belongsTo(() => Emission)
  declare emission: BelongsTo<typeof Emission>

  @hasOne(() => Notification)
  declare notification: HasOne<typeof Notification>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime | null
}
