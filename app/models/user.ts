import Auditeur from '#models/auditeur'
import DemandeAnnonce from '#models/demande_annonce'
import Employe from '#models/employe'
import hash from '@adonisjs/core/services/hash'
import { compose } from '@adonisjs/core/helpers'
import { withAuthFinder } from '@adonisjs/auth/mixins/lucid'
import { type AccessToken, DbAccessTokensProvider } from '@adonisjs/auth/access_tokens'
import { BaseModel, column, computed, hasMany, hasOne } from '@adonisjs/lucid/orm'
import type { HasMany, HasOne } from '@adonisjs/lucid/types/relations'
import { DateTime } from 'luxon'

export enum UserRole {
  AUDITEUR = 'AUDITEUR',
  EMPLOYE = 'EMPLOYE',
  ADMIN = 'ADMIN',
}

export default class User extends compose(
  BaseModel,
  withAuthFinder(hash, {
    uids: ['email'],
    passwordColumnName: 'motDePasse',
  })
) {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare nom: string

  @column()
  declare prenom: string

  @column()
  declare email: string

  @column({ columnName: 'mot_de_passe', serializeAs: null })
  declare motDePasse: string

  @column.date({ columnName: 'date_inscription' })
  declare dateInscription: DateTime

  @column()
  declare telephone: string

  @column()
  declare role: UserRole

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime | null

  @hasOne(() => Auditeur)
  declare auditeur: HasOne<typeof Auditeur>

  @hasOne(() => Employe)
  declare employe: HasOne<typeof Employe>

  @hasMany(() => DemandeAnnonce)
  declare demandeAnnonces: HasMany<typeof DemandeAnnonce>

  @computed()
  get fullName() {
    return `${this.nom} ${this.prenom}`.trim()
  }

  @computed()
  get initials() {
    const [first = '', last = ''] = this.fullName.split(' ')
    if (first && last) {
      return `${first.charAt(0)}${last.charAt(0)}`.toUpperCase()
    }
    return first.slice(0, 2).toUpperCase()
  }

  static accessTokens = DbAccessTokensProvider.forModel(User)
  declare currentAccessToken?: AccessToken
}
