/* eslint-disable prettier/prettier */
import type { routes } from './index.ts'

export interface ApiDefinition {
  auth: {
    register: typeof routes['auth.register']
    login: typeof routes['auth.login']
    logout: typeof routes['auth.logout']
    me: typeof routes['auth.me']
  }
  profile: {
    profile: {
      show: typeof routes['profile.profile.show']
    }
  }
  radios: {
    index: typeof routes['radios.index']
    show: typeof routes['radios.show']
    store: typeof routes['radios.store']
    update: typeof routes['radios.update']
    destroy: typeof routes['radios.destroy']
  }
  articles: {
    index: typeof routes['articles.index']
    show: typeof routes['articles.show']
    store: typeof routes['articles.store']
    update: typeof routes['articles.update']
    destroy: typeof routes['articles.destroy']
  }
  plannings: {
    index: typeof routes['plannings.index']
    show: typeof routes['plannings.show']
    store: typeof routes['plannings.store']
    update: typeof routes['plannings.update']
    destroy: typeof routes['plannings.destroy']
  }
  activites: {
    index: typeof routes['activites.index']
    show: typeof routes['activites.show']
    store: typeof routes['activites.store']
    update: typeof routes['activites.update']
    destroy: typeof routes['activites.destroy']
  }
  emissions: {
    index: typeof routes['emissions.index']
    show: typeof routes['emissions.show']
    store: typeof routes['emissions.store']
    update: typeof routes['emissions.update']
    destroy: typeof routes['emissions.destroy']
  }
  annonces: {
    index: typeof routes['annonces.index']
    show: typeof routes['annonces.show']
    store: typeof routes['annonces.store']
    update: typeof routes['annonces.update']
    destroy: typeof routes['annonces.destroy']
  }
  users: {
    index: typeof routes['users.index']
    show: typeof routes['users.show']
    store: typeof routes['users.store']
    update: typeof routes['users.update']
    destroy: typeof routes['users.destroy']
  }
  auditeurs: {
    index: typeof routes['auditeurs.index']
    show: typeof routes['auditeurs.show']
    store: typeof routes['auditeurs.store']
    update: typeof routes['auditeurs.update']
    destroy: typeof routes['auditeurs.destroy']
  }
  employes: {
    index: typeof routes['employes.index']
    show: typeof routes['employes.show']
    store: typeof routes['employes.store']
    update: typeof routes['employes.update']
    destroy: typeof routes['employes.destroy']
  }
  favoris: {
    index: typeof routes['favoris.index']
    show: typeof routes['favoris.show']
    store: typeof routes['favoris.store']
    update: typeof routes['favoris.update']
    destroy: typeof routes['favoris.destroy']
  }
  favorables: {
    index: typeof routes['favorables.index']
    show: typeof routes['favorables.show']
    store: typeof routes['favorables.store']
    update: typeof routes['favorables.update']
    destroy: typeof routes['favorables.destroy']
  }
  demandeAnnonces: {
    index: typeof routes['demande_annonces.index']
    show: typeof routes['demande_annonces.show']
    store: typeof routes['demande_annonces.store']
    update: typeof routes['demande_annonces.update']
    destroy: typeof routes['demande_annonces.destroy']
  }
  statistiques: {
    index: typeof routes['statistiques.index']
    show: typeof routes['statistiques.show']
    store: typeof routes['statistiques.store']
    update: typeof routes['statistiques.update']
    destroy: typeof routes['statistiques.destroy']
  }
  notifications: {
    index: typeof routes['notifications.index']
    show: typeof routes['notifications.show']
    store: typeof routes['notifications.store']
    update: typeof routes['notifications.update']
    destroy: typeof routes['notifications.destroy']
  }
}
