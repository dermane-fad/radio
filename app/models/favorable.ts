import Favori from '#models/favori'
import Radio from '#models/radio'
import { BaseModel, belongsTo, column } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import { DateTime } from 'luxon'

export default class Favorable extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column({ columnName: 'favoris_id' })
  declare favorisId: number

  @column({ columnName: 'radio_id' })
  declare radioId: number

  @belongsTo(() => Favori, {
    foreignKey: 'favorisId',
  })
  declare favoris: BelongsTo<typeof Favori>

  @belongsTo(() => Radio)
  declare radio: BelongsTo<typeof Radio>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime | null
}
