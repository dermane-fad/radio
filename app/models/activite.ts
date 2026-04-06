import Emission from '#models/emission'
import Planning from '#models/planning'
import {
  BaseModel,
  belongsTo,
  column,
  manyToMany,
} from '@adonisjs/lucid/orm'
import type { BelongsTo, ManyToMany } from '@adonisjs/lucid/types/relations'
import { DateTime } from 'luxon'

export enum EtatActive {
  PREVUE = 'PREVUE',
  EN_COURS = 'EN_COURS',
  ANNULER = 'ANNULER',
  PASSE = 'PASSE',
  REDIFFUSION = 'REDIFFUSION',
}

export default class Activite extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column.dateTime({ columnName: 'date_heure_debut' })
  declare dateHeureDebut: DateTime

  @column.dateTime({ columnName: 'date_heure_fin' })
  declare dateHeureFin: DateTime

  @column()
  declare etat: EtatActive

  @column()
  declare nom: string

  @column()
  declare animateurs: string

  @column({ columnName: 'potentiel_invites' })
  declare potentielInvites: string | null

  @column({ columnName: 'planning_id' })
  declare planningId: number

  @belongsTo(() => Planning)
  declare planning: BelongsTo<typeof Planning>

  @manyToMany(() => Emission, {
    pivotTable: 'activite_emission',
  })
  declare emissions: ManyToMany<typeof Emission>

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime | null
}
