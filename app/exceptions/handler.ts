import app from '@adonisjs/core/services/app'
import { type HttpContext, ExceptionHandler } from '@adonisjs/core/http'
import { errors as vineErrors } from '@vinejs/vine'

export default class HttpExceptionHandler extends ExceptionHandler {
  /**
   * In debug mode, the exception handler will display verbose errors
   * with pretty printed stack traces.
   */
  protected debug = !app.inProduction

  /**
   * The method is used for handling errors and returning
   * response to the client
   */
  async handle(error: unknown, ctx: HttpContext) {
    const err = error as {
      status?: number
      messages?: unknown
      message?: string
    }

    if (error instanceof vineErrors.E_VALIDATION_ERROR || err.status === 422) {
      const messages = error instanceof vineErrors.E_VALIDATION_ERROR ? error.messages : err.messages
      return ctx.response.status(422).send({
        status: 'error',
        message: 'Validation echouee',
        errors: messages,
      })
    }

    if (err.status === 401) {
      return ctx.response.status(401).send({
        status: 'error',
        message: 'Non autorise',
      })
    }

    if (err.status === 404) {
      return ctx.response.status(404).send({
        status: 'error',
        message: 'Ressource non trouvee',
      })
    }

    return ctx.response.status(500).send({
      status: 'error',
      message: 'Erreur interne du serveur',
    })
  }

  /**
   * The method is used to report error to the logging service or
   * the a third party error monitoring service.
   *
   * @note You should not attempt to send a response from this method.
   */
  async report(error: unknown, ctx: HttpContext) {
    return super.report(error, ctx)
  }
}
