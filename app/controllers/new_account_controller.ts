import User, { UserRole } from '#models/user'
import { signupValidator } from '#validators/user'
import type { HttpContext } from '@adonisjs/core/http'
import UserTransformer from '#transformers/user_transformer'
import { DateTime } from 'luxon'

export default class NewAccountController {
  async store({ request, serialize }: HttpContext) {
    const { fullName, email, password } = await request.validateUsing(signupValidator)
    const [nom = '', ...rest] = (fullName || '').trim().split(' ')
    const prenom = rest.join(' ') || nom

    const user = await User.create({
      nom,
      prenom,
      email,
      motDePasse: password,
      telephone: '',
      role: UserRole.AUDITEUR,
      dateInscription: DateTime.now(),
    })
    const token = await User.accessTokens.create(user)

    return serialize({
      user: UserTransformer.transform(user),
      token: token.value!.release(),
    })
  }
}
