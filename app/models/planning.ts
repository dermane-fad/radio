import Activite from '#models/activite'
import Employe from '#models/employe'
import {
  BaseModel,
  belongsTo,
  column,
  hasMany,
} from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import { DateTime } from 'luxon'

export default class Planning extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare attribute: string

  @column({ columnName: 'employe_id' })
  declare employeId: number

  @belongsTo(() => Employe)
  declare employe: BelongsTo<typeof Employe>

  @hasMany(() => Activite)
  declare activites: HasMany<typeof Activite>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime | null
}
