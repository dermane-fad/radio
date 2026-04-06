import '@adonisjs/core/types/http'

type ParamValue = string | number | bigint | boolean

export type ScannedRoutes = {
  ALL: {
    'auth.register': { paramsTuple?: []; params?: {} }
    'auth.login': { paramsTuple?: []; params?: {} }
    'auth.logout': { paramsTuple?: []; params?: {} }
    'auth.me': { paramsTuple?: []; params?: {} }
    'profile.profile.show': { paramsTuple?: []; params?: {} }
    'radios.index': { paramsTuple?: []; params?: {} }
    'radios.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'radios.store': { paramsTuple?: []; params?: {} }
    'radios.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'radios.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'articles.index': { paramsTuple?: []; params?: {} }
    'articles.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'articles.store': { paramsTuple?: []; params?: {} }
    'articles.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'articles.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'plannings.index': { paramsTuple?: []; params?: {} }
    'plannings.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'plannings.store': { paramsTuple?: []; params?: {} }
    'plannings.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'plannings.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'activites.index': { paramsTuple?: []; params?: {} }
    'activites.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'activites.store': { paramsTuple?: []; params?: {} }
    'activites.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'activites.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'emissions.index': { paramsTuple?: []; params?: {} }
    'emissions.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'emissions.store': { paramsTuple?: []; params?: {} }
    'emissions.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'emissions.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'annonces.index': { paramsTuple?: []; params?: {} }
    'annonces.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'annonces.store': { paramsTuple?: []; params?: {} }
    'annonces.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'annonces.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'users.index': { paramsTuple?: []; params?: {} }
    'users.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'users.store': { paramsTuple?: []; params?: {} }
    'users.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'users.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'auditeurs.index': { paramsTuple?: []; params?: {} }
    'auditeurs.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'auditeurs.store': { paramsTuple?: []; params?: {} }
    'auditeurs.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'auditeurs.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'employes.index': { paramsTuple?: []; params?: {} }
    'employes.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'employes.store': { paramsTuple?: []; params?: {} }
    'employes.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'employes.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'favoris.index': { paramsTuple?: []; params?: {} }
    'favoris.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'favoris.store': { paramsTuple?: []; params?: {} }
    'favoris.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'favoris.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'favorables.index': { paramsTuple?: []; params?: {} }
    'favorables.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'favorables.store': { paramsTuple?: []; params?: {} }
    'favorables.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'favorables.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'demande_annonces.index': { paramsTuple?: []; params?: {} }
    'demande_annonces.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'demande_annonces.store': { paramsTuple?: []; params?: {} }
    'demande_annonces.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'demande_annonces.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'statistiques.index': { paramsTuple?: []; params?: {} }
    'statistiques.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'statistiques.store': { paramsTuple?: []; params?: {} }
    'statistiques.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'statistiques.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'notifications.index': { paramsTuple?: []; params?: {} }
    'notifications.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'notifications.store': { paramsTuple?: []; params?: {} }
    'notifications.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'notifications.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  POST: {
    'auth.register': { paramsTuple?: []; params?: {} }
    'auth.login': { paramsTuple?: []; params?: {} }
    'auth.logout': { paramsTuple?: []; params?: {} }
    'radios.store': { paramsTuple?: []; params?: {} }
    'articles.store': { paramsTuple?: []; params?: {} }
    'plannings.store': { paramsTuple?: []; params?: {} }
    'activites.store': { paramsTuple?: []; params?: {} }
    'emissions.store': { paramsTuple?: []; params?: {} }
    'annonces.store': { paramsTuple?: []; params?: {} }
    'users.store': { paramsTuple?: []; params?: {} }
    'auditeurs.store': { paramsTuple?: []; params?: {} }
    'employes.store': { paramsTuple?: []; params?: {} }
    'favoris.store': { paramsTuple?: []; params?: {} }
    'favorables.store': { paramsTuple?: []; params?: {} }
    'demande_annonces.store': { paramsTuple?: []; params?: {} }
    'statistiques.store': { paramsTuple?: []; params?: {} }
    'notifications.store': { paramsTuple?: []; params?: {} }
  }
  GET: {
    'auth.me': { paramsTuple?: []; params?: {} }
    'profile.profile.show': { paramsTuple?: []; params?: {} }
    'radios.index': { paramsTuple?: []; params?: {} }
    'radios.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'articles.index': { paramsTuple?: []; params?: {} }
    'articles.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'plannings.index': { paramsTuple?: []; params?: {} }
    'plannings.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'activites.index': { paramsTuple?: []; params?: {} }
    'activites.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'emissions.index': { paramsTuple?: []; params?: {} }
    'emissions.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'annonces.index': { paramsTuple?: []; params?: {} }
    'annonces.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'users.index': { paramsTuple?: []; params?: {} }
    'users.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'auditeurs.index': { paramsTuple?: []; params?: {} }
    'auditeurs.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'employes.index': { paramsTuple?: []; params?: {} }
    'employes.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'favoris.index': { paramsTuple?: []; params?: {} }
    'favoris.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'favorables.index': { paramsTuple?: []; params?: {} }
    'favorables.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'demande_annonces.index': { paramsTuple?: []; params?: {} }
    'demande_annonces.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'statistiques.index': { paramsTuple?: []; params?: {} }
    'statistiques.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'notifications.index': { paramsTuple?: []; params?: {} }
    'notifications.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  HEAD: {
    'auth.me': { paramsTuple?: []; params?: {} }
    'profile.profile.show': { paramsTuple?: []; params?: {} }
    'radios.index': { paramsTuple?: []; params?: {} }
    'radios.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'articles.index': { paramsTuple?: []; params?: {} }
    'articles.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'plannings.index': { paramsTuple?: []; params?: {} }
    'plannings.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'activites.index': { paramsTuple?: []; params?: {} }
    'activites.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'emissions.index': { paramsTuple?: []; params?: {} }
    'emissions.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'annonces.index': { paramsTuple?: []; params?: {} }
    'annonces.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'users.index': { paramsTuple?: []; params?: {} }
    'users.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'auditeurs.index': { paramsTuple?: []; params?: {} }
    'auditeurs.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'employes.index': { paramsTuple?: []; params?: {} }
    'employes.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'favoris.index': { paramsTuple?: []; params?: {} }
    'favoris.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'favorables.index': { paramsTuple?: []; params?: {} }
    'favorables.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'demande_annonces.index': { paramsTuple?: []; params?: {} }
    'demande_annonces.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'statistiques.index': { paramsTuple?: []; params?: {} }
    'statistiques.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'notifications.index': { paramsTuple?: []; params?: {} }
    'notifications.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  PUT: {
    'radios.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'articles.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'plannings.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'activites.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'emissions.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'annonces.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'users.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'auditeurs.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'employes.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'favoris.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'favorables.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'demande_annonces.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'statistiques.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'notifications.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  DELETE: {
    'radios.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'articles.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'plannings.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'activites.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'emissions.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'annonces.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'users.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'auditeurs.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'employes.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'favoris.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'favorables.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'demande_annonces.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'statistiques.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'notifications.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
}
declare module '@adonisjs/core/types/http' {
  export interface RoutesList extends ScannedRoutes {}
}