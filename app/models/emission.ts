import Activite from '#models/activite'
import Annonce from '#models/annonce'
import Radio from '#models/radio'
import {
  BaseModel,
  belongsTo,
  column,
  hasOne,
  manyToMany,
} from '@adonisjs/lucid/orm'
import type { BelongsTo, HasOne, ManyToMany } from '@adonisjs/lucid/types/relations'
import { DateTime } from 'luxon'

export default class Emission extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare url: string

  @column({ columnName: 'en_direct' })
  declare enDirect: boolean

  @column({ columnName: 'radio_id' })
  declare radioId: number

  @belongsTo(() => Radio)
  declare radio: BelongsTo<typeof Radio>

  @manyToMany(() => Activite, {
    pivotTable: 'activite_emission',
  })
  declare activites: ManyToMany<typeof Activite>

  @hasOne(() => Annonce)
  declare annonce: HasOne<typeof Annonce>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime | null
}
