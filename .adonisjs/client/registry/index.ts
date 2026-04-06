/* eslint-disable prettier/prettier */
import type { AdonisEndpoint } from '@tuyau/core/types'
import type { Registry } from './schema.d.ts'
import type { ApiDefinition } from './tree.d.ts'

const placeholder: any = {}

const routes = {
  'auth.register': {
    methods: ["POST"],
    pattern: '/api/auth/register',
    tokens: [{"old":"/api/auth/register","type":0,"val":"api","end":""},{"old":"/api/auth/register","type":0,"val":"auth","end":""},{"old":"/api/auth/register","type":0,"val":"register","end":""}],
    types: placeholder as Registry['auth.register']['types'],
  },
  'auth.login': {
    methods: ["POST"],
    pattern: '/api/auth/login',
    tokens: [{"old":"/api/auth/login","type":0,"val":"api","end":""},{"old":"/api/auth/login","type":0,"val":"auth","end":""},{"old":"/api/auth/login","type":0,"val":"login","end":""}],
    types: placeholder as Registry['auth.login']['types'],
  },
  'auth.logout': {
    methods: ["POST"],
    pattern: '/api/auth/logout',
    tokens: [{"old":"/api/auth/logout","type":0,"val":"api","end":""},{"old":"/api/auth/logout","type":0,"val":"auth","end":""},{"old":"/api/auth/logout","type":0,"val":"logout","end":""}],
    types: placeholder as Registry['auth.logout']['types'],
  },
  'auth.me': {
    methods: ["GET","HEAD"],
    pattern: '/api/auth/me',
    tokens: [{"old":"/api/auth/me","type":0,"val":"api","end":""},{"old":"/api/auth/me","type":0,"val":"auth","end":""},{"old":"/api/auth/me","type":0,"val":"me","end":""}],
    types: placeholder as Registry['auth.me']['types'],
  },
  'profile.profile.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/account/profile',
    tokens: [{"old":"/api/account/profile","type":0,"val":"api","end":""},{"old":"/api/account/profile","type":0,"val":"account","end":""},{"old":"/api/account/profile","type":0,"val":"profile","end":""}],
    types: placeholder as Registry['profile.profile.show']['types'],
  },
  'radios.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/radios',
    tokens: [{"old":"/api/v1/radios","type":0,"val":"api","end":""},{"old":"/api/v1/radios","type":0,"val":"v1","end":""},{"old":"/api/v1/radios","type":0,"val":"radios","end":""}],
    types: placeholder as Registry['radios.index']['types'],
  },
  'radios.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/radios/:id',
    tokens: [{"old":"/api/v1/radios/:id","type":0,"val":"api","end":""},{"old":"/api/v1/radios/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/radios/:id","type":0,"val":"radios","end":""},{"old":"/api/v1/radios/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['radios.show']['types'],
  },
  'radios.store': {
    methods: ["POST"],
    pattern: '/api/v1/radios',
    tokens: [{"old":"/api/v1/radios","type":0,"val":"api","end":""},{"old":"/api/v1/radios","type":0,"val":"v1","end":""},{"old":"/api/v1/radios","type":0,"val":"radios","end":""}],
    types: placeholder as Registry['radios.store']['types'],
  },
  'radios.update': {
    methods: ["PUT"],
    pattern: '/api/v1/radios/:id',
    tokens: [{"old":"/api/v1/radios/:id","type":0,"val":"api","end":""},{"old":"/api/v1/radios/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/radios/:id","type":0,"val":"radios","end":""},{"old":"/api/v1/radios/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['radios.update']['types'],
  },
  'radios.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/radios/:id',
    tokens: [{"old":"/api/v1/radios/:id","type":0,"val":"api","end":""},{"old":"/api/v1/radios/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/radios/:id","type":0,"val":"radios","end":""},{"old":"/api/v1/radios/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['radios.destroy']['types'],
  },
  'articles.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/articles',
    tokens: [{"old":"/api/v1/articles","type":0,"val":"api","end":""},{"old":"/api/v1/articles","type":0,"val":"v1","end":""},{"old":"/api/v1/articles","type":0,"val":"articles","end":""}],
    types: placeholder as Registry['articles.index']['types'],
  },
  'articles.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/articles/:id',
    tokens: [{"old":"/api/v1/articles/:id","type":0,"val":"api","end":""},{"old":"/api/v1/articles/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/articles/:id","type":0,"val":"articles","end":""},{"old":"/api/v1/articles/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['articles.show']['types'],
  },
  'articles.store': {
    methods: ["POST"],
    pattern: '/api/v1/articles',
    tokens: [{"old":"/api/v1/articles","type":0,"val":"api","end":""},{"old":"/api/v1/articles","type":0,"val":"v1","end":""},{"old":"/api/v1/articles","type":0,"val":"articles","end":""}],
    types: placeholder as Registry['articles.store']['types'],
  },
  'articles.update': {
    methods: ["PUT"],
    pattern: '/api/v1/articles/:id',
    tokens: [{"old":"/api/v1/articles/:id","type":0,"val":"api","end":""},{"old":"/api/v1/articles/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/articles/:id","type":0,"val":"articles","end":""},{"old":"/api/v1/articles/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['articles.update']['types'],
  },
  'articles.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/articles/:id',
    tokens: [{"old":"/api/v1/articles/:id","type":0,"val":"api","end":""},{"old":"/api/v1/articles/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/articles/:id","type":0,"val":"articles","end":""},{"old":"/api/v1/articles/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['articles.destroy']['types'],
  },
  'plannings.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/plannings',
    tokens: [{"old":"/api/v1/plannings","type":0,"val":"api","end":""},{"old":"/api/v1/plannings","type":0,"val":"v1","end":""},{"old":"/api/v1/plannings","type":0,"val":"plannings","end":""}],
    types: placeholder as Registry['plannings.index']['types'],
  },
  'plannings.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/plannings/:id',
    tokens: [{"old":"/api/v1/plannings/:id","type":0,"val":"api","end":""},{"old":"/api/v1/plannings/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/plannings/:id","type":0,"val":"plannings","end":""},{"old":"/api/v1/plannings/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['plannings.show']['types'],
  },
  'plannings.store': {
    methods: ["POST"],
    pattern: '/api/v1/plannings',
    tokens: [{"old":"/api/v1/plannings","type":0,"val":"api","end":""},{"old":"/api/v1/plannings","type":0,"val":"v1","end":""},{"old":"/api/v1/plannings","type":0,"val":"plannings","end":""}],
    types: placeholder as Registry['plannings.store']['types'],
  },
  'plannings.update': {
    methods: ["PUT"],
    pattern: '/api/v1/plannings/:id',
    tokens: [{"old":"/api/v1/plannings/:id","type":0,"val":"api","end":""},{"old":"/api/v1/plannings/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/plannings/:id","type":0,"val":"plannings","end":""},{"old":"/api/v1/plannings/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['plannings.update']['types'],
  },
  'plannings.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/plannings/:id',
    tokens: [{"old":"/api/v1/plannings/:id","type":0,"val":"api","end":""},{"old":"/api/v1/plannings/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/plannings/:id","type":0,"val":"plannings","end":""},{"old":"/api/v1/plannings/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['plannings.destroy']['types'],
  },
  'activites.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/activites',
    tokens: [{"old":"/api/v1/activites","type":0,"val":"api","end":""},{"old":"/api/v1/activites","type":0,"val":"v1","end":""},{"old":"/api/v1/activites","type":0,"val":"activites","end":""}],
    types: placeholder as Registry['activites.index']['types'],
  },
  'activites.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/activites/:id',
    tokens: [{"old":"/api/v1/activites/:id","type":0,"val":"api","end":""},{"old":"/api/v1/activites/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/activites/:id","type":0,"val":"activites","end":""},{"old":"/api/v1/activites/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['activites.show']['types'],
  },
  'activites.store': {
    methods: ["POST"],
    pattern: '/api/v1/activites',
    tokens: [{"old":"/api/v1/activites","type":0,"val":"api","end":""},{"old":"/api/v1/activites","type":0,"val":"v1","end":""},{"old":"/api/v1/activites","type":0,"val":"activites","end":""}],
    types: placeholder as Registry['activites.store']['types'],
  },
  'activites.update': {
    methods: ["PUT"],
    pattern: '/api/v1/activites/:id',
    tokens: [{"old":"/api/v1/activites/:id","type":0,"val":"api","end":""},{"old":"/api/v1/activites/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/activites/:id","type":0,"val":"activites","end":""},{"old":"/api/v1/activites/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['activites.update']['types'],
  },
  'activites.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/activites/:id',
    tokens: [{"old":"/api/v1/activites/:id","type":0,"val":"api","end":""},{"old":"/api/v1/activites/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/activites/:id","type":0,"val":"activites","end":""},{"old":"/api/v1/activites/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['activites.destroy']['types'],
  },
  'emissions.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/emissions',
    tokens: [{"old":"/api/v1/emissions","type":0,"val":"api","end":""},{"old":"/api/v1/emissions","type":0,"val":"v1","end":""},{"old":"/api/v1/emissions","type":0,"val":"emissions","end":""}],
    types: placeholder as Registry['emissions.index']['types'],
  },
  'emissions.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/emissions/:id',
    tokens: [{"old":"/api/v1/emissions/:id","type":0,"val":"api","end":""},{"old":"/api/v1/emissions/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/emissions/:id","type":0,"val":"emissions","end":""},{"old":"/api/v1/emissions/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['emissions.show']['types'],
  },
  'emissions.store': {
    methods: ["POST"],
    pattern: '/api/v1/emissions',
    tokens: [{"old":"/api/v1/emissions","type":0,"val":"api","end":""},{"old":"/api/v1/emissions","type":0,"val":"v1","end":""},{"old":"/api/v1/emissions","type":0,"val":"emissions","end":""}],
    types: placeholder as Registry['emissions.store']['types'],
  },
  'emissions.update': {
    methods: ["PUT"],
    pattern: '/api/v1/emissions/:id',
    tokens: [{"old":"/api/v1/emissions/:id","type":0,"val":"api","end":""},{"old":"/api/v1/emissions/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/emissions/:id","type":0,"val":"emissions","end":""},{"old":"/api/v1/emissions/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['emissions.update']['types'],
  },
  'emissions.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/emissions/:id',
    tokens: [{"old":"/api/v1/emissions/:id","type":0,"val":"api","end":""},{"old":"/api/v1/emissions/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/emissions/:id","type":0,"val":"emissions","end":""},{"old":"/api/v1/emissions/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['emissions.destroy']['types'],
  },
  'annonces.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/annonces',
    tokens: [{"old":"/api/v1/annonces","type":0,"val":"api","end":""},{"old":"/api/v1/annonces","type":0,"val":"v1","end":""},{"old":"/api/v1/annonces","type":0,"val":"annonces","end":""}],
    types: placeholder as Registry['annonces.index']['types'],
  },
  'annonces.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/annonces/:id',
    tokens: [{"old":"/api/v1/annonces/:id","type":0,"val":"api","end":""},{"old":"/api/v1/annonces/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/annonces/:id","type":0,"val":"annonces","end":""},{"old":"/api/v1/annonces/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['annonces.show']['types'],
  },
  'annonces.store': {
    methods: ["POST"],
    pattern: '/api/v1/annonces',
    tokens: [{"old":"/api/v1/annonces","type":0,"val":"api","end":""},{"old":"/api/v1/annonces","type":0,"val":"v1","end":""},{"old":"/api/v1/annonces","type":0,"val":"annonces","end":""}],
    types: placeholder as Registry['annonces.store']['types'],
  },
  'annonces.update': {
    methods: ["PUT"],
    pattern: '/api/v1/annonces/:id',
    tokens: [{"old":"/api/v1/annonces/:id","type":0,"val":"api","end":""},{"old":"/api/v1/annonces/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/annonces/:id","type":0,"val":"annonces","end":""},{"old":"/api/v1/annonces/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['annonces.update']['types'],
  },
  'annonces.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/annonces/:id',
    tokens: [{"old":"/api/v1/annonces/:id","type":0,"val":"api","end":""},{"old":"/api/v1/annonces/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/annonces/:id","type":0,"val":"annonces","end":""},{"old":"/api/v1/annonces/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['annonces.destroy']['types'],
  },
  'users.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/users',
    tokens: [{"old":"/api/v1/users","type":0,"val":"api","end":""},{"old":"/api/v1/users","type":0,"val":"v1","end":""},{"old":"/api/v1/users","type":0,"val":"users","end":""}],
    types: placeholder as Registry['users.index']['types'],
  },
  'users.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/users/:id',
    tokens: [{"old":"/api/v1/users/:id","type":0,"val":"api","end":""},{"old":"/api/v1/users/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/users/:id","type":0,"val":"users","end":""},{"old":"/api/v1/users/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['users.show']['types'],
  },
  'users.store': {
    methods: ["POST"],
    pattern: '/api/v1/users',
    tokens: [{"old":"/api/v1/users","type":0,"val":"api","end":""},{"old":"/api/v1/users","type":0,"val":"v1","end":""},{"old":"/api/v1/users","type":0,"val":"users","end":""}],
    types: placeholder as Registry['users.store']['types'],
  },
  'users.update': {
    methods: ["PUT"],
    pattern: '/api/v1/users/:id',
    tokens: [{"old":"/api/v1/users/:id","type":0,"val":"api","end":""},{"old":"/api/v1/users/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/users/:id","type":0,"val":"users","end":""},{"old":"/api/v1/users/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['users.update']['types'],
  },
  'users.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/users/:id',
    tokens: [{"old":"/api/v1/users/:id","type":0,"val":"api","end":""},{"old":"/api/v1/users/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/users/:id","type":0,"val":"users","end":""},{"old":"/api/v1/users/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['users.destroy']['types'],
  },
  'auditeurs.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/auditeurs',
    tokens: [{"old":"/api/v1/auditeurs","type":0,"val":"api","end":""},{"old":"/api/v1/auditeurs","type":0,"val":"v1","end":""},{"old":"/api/v1/auditeurs","type":0,"val":"auditeurs","end":""}],
    types: placeholder as Registry['auditeurs.index']['types'],
  },
  'auditeurs.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/auditeurs/:id',
    tokens: [{"old":"/api/v1/auditeurs/:id","type":0,"val":"api","end":""},{"old":"/api/v1/auditeurs/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/auditeurs/:id","type":0,"val":"auditeurs","end":""},{"old":"/api/v1/auditeurs/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['auditeurs.show']['types'],
  },
  'auditeurs.store': {
    methods: ["POST"],
    pattern: '/api/v1/auditeurs',
    tokens: [{"old":"/api/v1/auditeurs","type":0,"val":"api","end":""},{"old":"/api/v1/auditeurs","type":0,"val":"v1","end":""},{"old":"/api/v1/auditeurs","type":0,"val":"auditeurs","end":""}],
    types: placeholder as Registry['auditeurs.store']['types'],
  },
  'auditeurs.update': {
    methods: ["PUT"],
    pattern: '/api/v1/auditeurs/:id',
    tokens: [{"old":"/api/v1/auditeurs/:id","type":0,"val":"api","end":""},{"old":"/api/v1/auditeurs/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/auditeurs/:id","type":0,"val":"auditeurs","end":""},{"old":"/api/v1/auditeurs/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['auditeurs.update']['types'],
  },
  'auditeurs.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/auditeurs/:id',
    tokens: [{"old":"/api/v1/auditeurs/:id","type":0,"val":"api","end":""},{"old":"/api/v1/auditeurs/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/auditeurs/:id","type":0,"val":"auditeurs","end":""},{"old":"/api/v1/auditeurs/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['auditeurs.destroy']['types'],
  },
  'employes.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/employes',
    tokens: [{"old":"/api/v1/employes","type":0,"val":"api","end":""},{"old":"/api/v1/employes","type":0,"val":"v1","end":""},{"old":"/api/v1/employes","type":0,"val":"employes","end":""}],
    types: placeholder as Registry['employes.index']['types'],
  },
  'employes.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/employes/:id',
    tokens: [{"old":"/api/v1/employes/:id","type":0,"val":"api","end":""},{"old":"/api/v1/employes/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/employes/:id","type":0,"val":"employes","end":""},{"old":"/api/v1/employes/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['employes.show']['types'],
  },
  'employes.store': {
    methods: ["POST"],
    pattern: '/api/v1/employes',
    tokens: [{"old":"/api/v1/employes","type":0,"val":"api","end":""},{"old":"/api/v1/employes","type":0,"val":"v1","end":""},{"old":"/api/v1/employes","type":0,"val":"employes","end":""}],
    types: placeholder as Registry['employes.store']['types'],
  },
  'employes.update': {
    methods: ["PUT"],
    pattern: '/api/v1/employes/:id',
    tokens: [{"old":"/api/v1/employes/:id","type":0,"val":"api","end":""},{"old":"/api/v1/employes/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/employes/:id","type":0,"val":"employes","end":""},{"old":"/api/v1/employes/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['employes.update']['types'],
  },
  'employes.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/employes/:id',
    tokens: [{"old":"/api/v1/employes/:id","type":0,"val":"api","end":""},{"old":"/api/v1/employes/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/employes/:id","type":0,"val":"employes","end":""},{"old":"/api/v1/employes/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['employes.destroy']['types'],
  },
  'favoris.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/favoris',
    tokens: [{"old":"/api/v1/favoris","type":0,"val":"api","end":""},{"old":"/api/v1/favoris","type":0,"val":"v1","end":""},{"old":"/api/v1/favoris","type":0,"val":"favoris","end":""}],
    types: placeholder as Registry['favoris.index']['types'],
  },
  'favoris.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/favoris/:id',
    tokens: [{"old":"/api/v1/favoris/:id","type":0,"val":"api","end":""},{"old":"/api/v1/favoris/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/favoris/:id","type":0,"val":"favoris","end":""},{"old":"/api/v1/favoris/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['favoris.show']['types'],
  },
  'favoris.store': {
    methods: ["POST"],
    pattern: '/api/v1/favoris',
    tokens: [{"old":"/api/v1/favoris","type":0,"val":"api","end":""},{"old":"/api/v1/favoris","type":0,"val":"v1","end":""},{"old":"/api/v1/favoris","type":0,"val":"favoris","end":""}],
    types: placeholder as Registry['favoris.store']['types'],
  },
  'favoris.update': {
    methods: ["PUT"],
    pattern: '/api/v1/favoris/:id',
    tokens: [{"old":"/api/v1/favoris/:id","type":0,"val":"api","end":""},{"old":"/api/v1/favoris/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/favoris/:id","type":0,"val":"favoris","end":""},{"old":"/api/v1/favoris/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['favoris.update']['types'],
  },
  'favoris.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/favoris/:id',
    tokens: [{"old":"/api/v1/favoris/:id","type":0,"val":"api","end":""},{"old":"/api/v1/favoris/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/favoris/:id","type":0,"val":"favoris","end":""},{"old":"/api/v1/favoris/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['favoris.destroy']['types'],
  },
  'favorables.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/favorables',
    tokens: [{"old":"/api/v1/favorables","type":0,"val":"api","end":""},{"old":"/api/v1/favorables","type":0,"val":"v1","end":""},{"old":"/api/v1/favorables","type":0,"val":"favorables","end":""}],
    types: placeholder as Registry['favorables.index']['types'],
  },
  'favorables.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/favorables/:id',
    tokens: [{"old":"/api/v1/favorables/:id","type":0,"val":"api","end":""},{"old":"/api/v1/favorables/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/favorables/:id","type":0,"val":"favorables","end":""},{"old":"/api/v1/favorables/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['favorables.show']['types'],
  },
  'favorables.store': {
    methods: ["POST"],
    pattern: '/api/v1/favorables',
    tokens: [{"old":"/api/v1/favorables","type":0,"val":"api","end":""},{"old":"/api/v1/favorables","type":0,"val":"v1","end":""},{"old":"/api/v1/favorables","type":0,"val":"favorables","end":""}],
    types: placeholder as Registry['favorables.store']['types'],
  },
  'favorables.update': {
    methods: ["PUT"],
    pattern: '/api/v1/favorables/:id',
    tokens: [{"old":"/api/v1/favorables/:id","type":0,"val":"api","end":""},{"old":"/api/v1/favorables/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/favorables/:id","type":0,"val":"favorables","end":""},{"old":"/api/v1/favorables/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['favorables.update']['types'],
  },
  'favorables.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/favorables/:id',
    tokens: [{"old":"/api/v1/favorables/:id","type":0,"val":"api","end":""},{"old":"/api/v1/favorables/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/favorables/:id","type":0,"val":"favorables","end":""},{"old":"/api/v1/favorables/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['favorables.destroy']['types'],
  },
  'demande_annonces.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/demande-annonces',
    tokens: [{"old":"/api/v1/demande-annonces","type":0,"val":"api","end":""},{"old":"/api/v1/demande-annonces","type":0,"val":"v1","end":""},{"old":"/api/v1/demande-annonces","type":0,"val":"demande-annonces","end":""}],
    types: placeholder as Registry['demande_annonces.index']['types'],
  },
  'demande_annonces.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/demande-annonces/:id',
    tokens: [{"old":"/api/v1/demande-annonces/:id","type":0,"val":"api","end":""},{"old":"/api/v1/demande-annonces/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/demande-annonces/:id","type":0,"val":"demande-annonces","end":""},{"old":"/api/v1/demande-annonces/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['demande_annonces.show']['types'],
  },
  'demande_annonces.store': {
    methods: ["POST"],
    pattern: '/api/v1/demande-annonces',
    tokens: [{"old":"/api/v1/demande-annonces","type":0,"val":"api","end":""},{"old":"/api/v1/demande-annonces","type":0,"val":"v1","end":""},{"old":"/api/v1/demande-annonces","type":0,"val":"demande-annonces","end":""}],
    types: placeholder as Registry['demande_annonces.store']['types'],
  },
  'demande_annonces.update': {
    methods: ["PUT"],
    pattern: '/api/v1/demande-annonces/:id',
    tokens: [{"old":"/api/v1/demande-annonces/:id","type":0,"val":"api","end":""},{"old":"/api/v1/demande-annonces/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/demande-annonces/:id","type":0,"val":"demande-annonces","end":""},{"old":"/api/v1/demande-annonces/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['demande_annonces.update']['types'],
  },
  'demande_annonces.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/demande-annonces/:id',
    tokens: [{"old":"/api/v1/demande-annonces/:id","type":0,"val":"api","end":""},{"old":"/api/v1/demande-annonces/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/demande-annonces/:id","type":0,"val":"demande-annonces","end":""},{"old":"/api/v1/demande-annonces/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['demande_annonces.destroy']['types'],
  },
  'statistiques.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/statistiques',
    tokens: [{"old":"/api/v1/statistiques","type":0,"val":"api","end":""},{"old":"/api/v1/statistiques","type":0,"val":"v1","end":""},{"old":"/api/v1/statistiques","type":0,"val":"statistiques","end":""}],
    types: placeholder as Registry['statistiques.index']['types'],
  },
  'statistiques.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/statistiques/:id',
    tokens: [{"old":"/api/v1/statistiques/:id","type":0,"val":"api","end":""},{"old":"/api/v1/statistiques/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/statistiques/:id","type":0,"val":"statistiques","end":""},{"old":"/api/v1/statistiques/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['statistiques.show']['types'],
  },
  'statistiques.store': {
    methods: ["POST"],
    pattern: '/api/v1/statistiques',
    tokens: [{"old":"/api/v1/statistiques","type":0,"val":"api","end":""},{"old":"/api/v1/statistiques","type":0,"val":"v1","end":""},{"old":"/api/v1/statistiques","type":0,"val":"statistiques","end":""}],
    types: placeholder as Registry['statistiques.store']['types'],
  },
  'statistiques.update': {
    methods: ["PUT"],
    pattern: '/api/v1/statistiques/:id',
    tokens: [{"old":"/api/v1/statistiques/:id","type":0,"val":"api","end":""},{"old":"/api/v1/statistiques/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/statistiques/:id","type":0,"val":"statistiques","end":""},{"old":"/api/v1/statistiques/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['statistiques.update']['types'],
  },
  'statistiques.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/statistiques/:id',
    tokens: [{"old":"/api/v1/statistiques/:id","type":0,"val":"api","end":""},{"old":"/api/v1/statistiques/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/statistiques/:id","type":0,"val":"statistiques","end":""},{"old":"/api/v1/statistiques/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['statistiques.destroy']['types'],
  },
  'notifications.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/notifications',
    tokens: [{"old":"/api/v1/notifications","type":0,"val":"api","end":""},{"old":"/api/v1/notifications","type":0,"val":"v1","end":""},{"old":"/api/v1/notifications","type":0,"val":"notifications","end":""}],
    types: placeholder as Registry['notifications.index']['types'],
  },
  'notifications.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/notifications/:id',
    tokens: [{"old":"/api/v1/notifications/:id","type":0,"val":"api","end":""},{"old":"/api/v1/notifications/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/notifications/:id","type":0,"val":"notifications","end":""},{"old":"/api/v1/notifications/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['notifications.show']['types'],
  },
  'notifications.store': {
    methods: ["POST"],
    pattern: '/api/v1/notifications',
    tokens: [{"old":"/api/v1/notifications","type":0,"val":"api","end":""},{"old":"/api/v1/notifications","type":0,"val":"v1","end":""},{"old":"/api/v1/notifications","type":0,"val":"notifications","end":""}],
    types: placeholder as Registry['notifications.store']['types'],
  },
  'notifications.update': {
    methods: ["PUT"],
    pattern: '/api/v1/notifications/:id',
    tokens: [{"old":"/api/v1/notifications/:id","type":0,"val":"api","end":""},{"old":"/api/v1/notifications/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/notifications/:id","type":0,"val":"notifications","end":""},{"old":"/api/v1/notifications/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['notifications.update']['types'],
  },
  'notifications.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/notifications/:id',
    tokens: [{"old":"/api/v1/notifications/:id","type":0,"val":"api","end":""},{"old":"/api/v1/notifications/:id","type":0,"val":"v1","end":""},{"old":"/api/v1/notifications/:id","type":0,"val":"notifications","end":""},{"old":"/api/v1/notifications/:id","type":1,"val":"id","end":""}],
    types: placeholder as Registry['notifications.destroy']['types'],
  },
} as const satisfies Record<string, AdonisEndpoint>

export { routes }

export const registry = {
  routes,
  $tree: {} as ApiDefinition,
}

declare module '@tuyau/core/types' {
  export interface UserRegistry {
    routes: typeof routes
    $tree: ApiDefinition
  }
}
