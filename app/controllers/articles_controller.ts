import Article from '#models/article'
import { storeArticleValidator, updateArticleValidator } from '#validators/article'
import type { HttpContext } from '@adonisjs/core/http'

export default class ArticlesController {
  async index({ response }: HttpContext) {
    const articles = await Article.query().preload('radio')
    return response.ok({ success: true, message: 'Articles list', data: articles })
  }

  async show({ params, response }: HttpContext) {
    const article = await Article.query().where('id', params.id).preload('radio').first()

    if (!article) {
      return response.notFound({ success: false, message: 'Article not found' })
    }

    return response.ok({ success: true, message: 'Article details', data: article })
  }

  async store({ request, response }: HttpContext) {
    const payload = await request.validateUsing(storeArticleValidator)
    const article = await Article.create(payload)
    return response.created({ success: true, message: 'Article created', data: article })
  }

  async update({ params, request, response }: HttpContext) {
    const article = await Article.find(params.id)
    if (!article) {
      return response.notFound({ success: false, message: 'Article not found' })
    }

    const payload = await request.validateUsing(updateArticleValidator)
    article.merge(payload)
    await article.save()

    return response.ok({ success: true, message: 'Article updated', data: article })
  }

  async destroy({ params, response }: HttpContext) {
    const article = await Article.find(params.id)
    if (!article) {
      return response.notFound({ success: false, message: 'Article not found' })
    }

    await article.delete()
    return response.ok({ success: true, message: 'Article deleted' })
  }
}
