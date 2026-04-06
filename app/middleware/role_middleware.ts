import { UserRole } from '#models/user'
import type { HttpContext } from '@adonisjs/core/http'
import type { NextFn } from '@adonisjs/core/types/http'

export default class RoleMiddleware {
  async handle(
    ctx: HttpContext,
    next: NextFn,
    options: {
      roles?: UserRole[]
    } = {}
  ) {
    const user = ctx.auth.getUserOrFail()

    if (options.roles?.length && !options.roles.includes(user.role)) {
      return ctx.response.forbidden({ success: false, message: 'Acces refuse' })
    }

    return next()
  }
}