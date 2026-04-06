import Annonce from '#models/annonce'
import Radio from '#models/radio'
import { BaseModel, belongsTo, column } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import { DateTime } from 'luxon'

export default class Notification extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare contenu: string

  @column({ columnName: 'radio_id' })
  declare radioId: number

  @column({ columnName: 'annonce_id' })
  declare annonceId: number | null

  @belongsTo(() => Radio)
  declare radio: BelongsTo<typeof Radio>

  @belongsTo(() => Annonce)
  declare annonce: BelongsTo<typeof Annonce>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime | null
}
