import Radio from '#models/radio'
import { BaseModel, belongsTo, column } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import { DateTime } from 'luxon'

export default class Statistique extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column({ columnName: 'nombre_auditeur' })
  declare nombreAuditeur: number

  @column({ columnName: 'nombre_emission' })
  declare nombreEmission: number

  @column({ columnName: 'nombre_de_demande' })
  declare nombreDeDemande: number

  @column({ columnName: 'radio_id' })
  declare radioId: number

  @belongsTo(() => Radio)
  declare radio: BelongsTo<typeof Radio>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime | null
}
