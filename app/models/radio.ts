import Article from '#models/article'
import DemandeAnnonce from '#models/demande_annonce'
import Emission from '#models/emission'
import Notification from '#models/notification'
import Statistique from '#models/statistique'
import {
  BaseModel,
  column,
  hasMany,
  hasOne,
} from '@adonisjs/lucid/orm'
import type { HasMany, HasOne } from '@adonisjs/lucid/types/relations'
import { DateTime } from 'luxon'

export default class Radio extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare station: string

  @column()
  declare localisation: string

  @column()
  declare frequence: string

  @column()
  declare url: string

  @column()
  declare contact: string

  @column()
  declare email: string

  @column({ columnName: 'mot_de_passe', serializeAs: null })
  declare motDePasse: string

  @hasOne(() => Statistique)
  declare statistique: HasOne<typeof Statistique>

  @hasMany(() => Article)
  declare articles: HasMany<typeof Article>

  @hasMany(() => Emission)
  declare emissions: HasMany<typeof Emission>

  @hasOne(() => Notification)
  declare notification: HasOne<typeof Notification>

  @hasMany(() => DemandeAnnonce)
  declare demandeAnnonces: HasMany<typeof DemandeAnnonce>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime | null
}
