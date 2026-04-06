import Article from '#models/article'
import Radio from '#models/radio'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class extends BaseSeeder {
  async run() {
    const existing = await Article.query().count('* as total')
    if (Number(existing[0].$extras.total) > 0) {
      return
    }

    const radios = await Radio.query().orderBy('id', 'asc')
    for (const radio of radios) {
      for (let i = 1; i <= 5; i++) {
        await Article.create({
          radioId: radio.id,
          titreArticle: `Article ${i} - ${radio.station}`,
          contenu: `Contenu article ${i} pour ${radio.station}`,
        })
      }
    }
  }
}
