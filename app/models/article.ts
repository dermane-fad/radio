import Radio from '#models/radio'
import { BaseModel, belongsTo, column } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import { DateTime } from 'luxon'

export default class Article extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column({ columnName: 'titre_article' })
  declare titreArticle: string

  @column()
  declare contenu: string

  @column({ columnName: 'radio_id' })
  declare radioId: number

  @belongsTo(() => Radio)
  declare radio: BelongsTo<typeof Radio>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime | null
}
