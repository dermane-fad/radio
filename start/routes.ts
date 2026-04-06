/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import { middleware } from '#start/kernel'
import router from '@adonisjs/core/services/router'
import AuthController from '#controllers/auth_controller'
import ProfileController from '#controllers/profile_controller'
import UsersController from '#controllers/users_controller'
import AuditeursController from '#controllers/auditeurs_controller'
import EmployesController from '#controllers/employes_controller'
import RadiosController from '#controllers/radios_controller'
import StatistiquesController from '#controllers/statistiques_controller'
import ArticlesController from '#controllers/articles_controller'
import PlanningsController from '#controllers/plannings_controller'
import ActivitesController from '#controllers/activites_controller'
import EmissionsController from '#controllers/emissions_controller'
import AnnoncesController from '#controllers/annonces_controller'
import NotificationsController from '#controllers/notifications_controller'
import FavorisController from '#controllers/favoris_controller'
import FavorablesController from '#controllers/favorables_controller'
import DemandeAnnoncesController from '#controllers/demande_annonces_controller'
import { UserRole } from '#models/user'

router
  .group(() => {
    router.post('register', [AuthController, 'register'])
    router.post('login', [AuthController, 'login'])
    router.post('logout', [AuthController, 'logout']).use(middleware.auth())
    router.get('me', [AuthController, 'me']).use(middleware.auth())
  })
  .prefix('/api/auth')
  

router
  .group(() => {
    router.get('/profile', [ProfileController, 'show'])
  })
  .prefix('/api/account')
  .as('profile')
  .use(middleware.auth())

router
  .group(() => {
    router.get('/', [RadiosController, 'index'])
    router.get('/:id', [RadiosController, 'show'])
    router.post('/', [RadiosController, 'store']).use(middleware.auth()).use(
      middleware.role({ roles: [UserRole.EMPLOYE, UserRole.ADMIN] })
    )
    router.put('/:id', [RadiosController, 'update']).use(middleware.auth()).use(
      middleware.role({ roles: [UserRole.EMPLOYE, UserRole.ADMIN] })
    )
    router.delete('/:id', [RadiosController, 'destroy']).use(middleware.auth()).use(
      middleware.role({ roles: [UserRole.EMPLOYE, UserRole.ADMIN] })
    )
  })
  .prefix('/api/v1/radios')

router
  .group(() => {
    router.get('/', [ArticlesController, 'index'])
    router.get('/:id', [ArticlesController, 'show'])
    router.post('/', [ArticlesController, 'store']).use(middleware.auth()).use(
      middleware.role({ roles: [UserRole.EMPLOYE, UserRole.ADMIN] })
    )
    router.put('/:id', [ArticlesController, 'update']).use(middleware.auth()).use(
      middleware.role({ roles: [UserRole.EMPLOYE, UserRole.ADMIN] })
    )
    router.delete('/:id', [ArticlesController, 'destroy']).use(middleware.auth()).use(
      middleware.role({ roles: [UserRole.EMPLOYE, UserRole.ADMIN] })
    )
  })
  .prefix('/api/v1/articles')

router
  .group(() => {
    router.get('/', [PlanningsController, 'index'])
    router.get('/:id', [PlanningsController, 'show'])
    router.post('/', [PlanningsController, 'store']).use(middleware.auth()).use(
      middleware.role({ roles: [UserRole.EMPLOYE, UserRole.ADMIN] })
    )
    router.put('/:id', [PlanningsController, 'update']).use(middleware.auth()).use(
      middleware.role({ roles: [UserRole.EMPLOYE, UserRole.ADMIN] })
    )
    router.delete('/:id', [PlanningsController, 'destroy']).use(middleware.auth()).use(
      middleware.role({ roles: [UserRole.EMPLOYE, UserRole.ADMIN] })
    )
  })
  .prefix('/api/v1/plannings')

router
  .group(() => {
    router.get('/', [ActivitesController, 'index'])
    router.get('/:id', [ActivitesController, 'show'])
    router.post('/', [ActivitesController, 'store']).use(middleware.auth()).use(
      middleware.role({ roles: [UserRole.EMPLOYE, UserRole.ADMIN] })
    )
    router.put('/:id', [ActivitesController, 'update']).use(middleware.auth()).use(
      middleware.role({ roles: [UserRole.EMPLOYE, UserRole.ADMIN] })
    )
    router.delete('/:id', [ActivitesController, 'destroy']).use(middleware.auth()).use(
      middleware.role({ roles: [UserRole.EMPLOYE, UserRole.ADMIN] })
    )
  })
  .prefix('/api/v1/activites')

router
  .group(() => {
    router.get('/', [EmissionsController, 'index'])
    router.get('/:id', [EmissionsController, 'show'])
    router.post('/', [EmissionsController, 'store']).use(middleware.auth()).use(
      middleware.role({ roles: [UserRole.EMPLOYE, UserRole.ADMIN] })
    )
    router.put('/:id', [EmissionsController, 'update']).use(middleware.auth()).use(
      middleware.role({ roles: [UserRole.EMPLOYE, UserRole.ADMIN] })
    )
    router.delete('/:id', [EmissionsController, 'destroy']).use(middleware.auth()).use(
      middleware.role({ roles: [UserRole.EMPLOYE, UserRole.ADMIN] })
    )
  })
  .prefix('/api/v1/emissions')

router
  .group(() => {
    router.get('/', [AnnoncesController, 'index'])
    router.get('/:id', [AnnoncesController, 'show'])
    router.post('/', [AnnoncesController, 'store']).use(middleware.auth()).use(
      middleware.role({ roles: [UserRole.EMPLOYE, UserRole.ADMIN] })
    )
    router.put('/:id', [AnnoncesController, 'update']).use(middleware.auth()).use(
      middleware.role({ roles: [UserRole.EMPLOYE, UserRole.ADMIN] })
    )
    router.delete('/:id', [AnnoncesController, 'destroy']).use(middleware.auth()).use(
      middleware.role({ roles: [UserRole.EMPLOYE, UserRole.ADMIN] })
    )
  })
  .prefix('/api/v1/annonces')

router
  .group(() => {
    router.get('/', [UsersController, 'index'])
    router.get('/:id', [UsersController, 'show'])
    router.post('/', [UsersController, 'store'])
    router.put('/:id', [UsersController, 'update'])
    router.delete('/:id', [UsersController, 'destroy'])
  })
  .prefix('/api/v1/users')
  .use(middleware.auth())
  .use(middleware.role({ roles: [UserRole.ADMIN] }))

router
  .group(() => {
    router.get('/', [AuditeursController, 'index'])
    router.get('/:id', [AuditeursController, 'show'])
    router.post('/', [AuditeursController, 'store'])
    router.put('/:id', [AuditeursController, 'update'])
    router.delete('/:id', [AuditeursController, 'destroy'])
  })
  .prefix('/api/v1/auditeurs')
  .use(middleware.auth())
  .use(middleware.role({ roles: [UserRole.ADMIN] }))

router
  .group(() => {
    router.get('/', [EmployesController, 'index'])
    router.get('/:id', [EmployesController, 'show'])
    router.post('/', [EmployesController, 'store'])
    router.put('/:id', [EmployesController, 'update'])
    router.delete('/:id', [EmployesController, 'destroy'])
  })
  .prefix('/api/v1/employes')
  .use(middleware.auth())
  .use(middleware.role({ roles: [UserRole.ADMIN] }))

router
  .group(() => {
    router.get('/', [FavorisController, 'index'])
    router.get('/:id', [FavorisController, 'show'])
    router.post('/', [FavorisController, 'store'])
    router.put('/:id', [FavorisController, 'update'])
    router.delete('/:id', [FavorisController, 'destroy'])
  })
  .prefix('/api/v1/favoris')
  .use(middleware.auth())
  .use(middleware.role({ roles: [UserRole.AUDITEUR] }))

router
  .group(() => {
    router.get('/', [FavorablesController, 'index'])
    router.get('/:id', [FavorablesController, 'show'])
    router.post('/', [FavorablesController, 'store'])
    router.put('/:id', [FavorablesController, 'update'])
    router.delete('/:id', [FavorablesController, 'destroy'])
  })
  .prefix('/api/v1/favorables')
  .use(middleware.auth())
  .use(middleware.role({ roles: [UserRole.AUDITEUR] }))

router
  .group(() => {
    router.get('/', [DemandeAnnoncesController, 'index'])
    router.get('/:id', [DemandeAnnoncesController, 'show'])
    router.post('/', [DemandeAnnoncesController, 'store'])
    router.put('/:id', [DemandeAnnoncesController, 'update'])
    router.delete('/:id', [DemandeAnnoncesController, 'destroy'])
  })
  .prefix('/api/v1/demande-annonces')
  .use(middleware.auth())
  .use(middleware.role({ roles: [UserRole.AUDITEUR] }))

router
  .group(() => {
    router.get('/', [StatistiquesController, 'index'])
    router.get('/:id', [StatistiquesController, 'show'])
    router.post('/', [StatistiquesController, 'store'])
    router.put('/:id', [StatistiquesController, 'update'])
    router.delete('/:id', [StatistiquesController, 'destroy'])
  })
  .prefix('/api/v1/statistiques')
  .use(middleware.auth())
  .use(middleware.role({ roles: [UserRole.EMPLOYE, UserRole.ADMIN] }))

router
  .group(() => {
    router.get('/', [NotificationsController, 'index'])
    router.get('/:id', [NotificationsController, 'show'])
    router.post('/', [NotificationsController, 'store'])
    router.put('/:id', [NotificationsController, 'update'])
    router.delete('/:id', [NotificationsController, 'destroy'])
  })
  .prefix('/api/v1/notifications')
  .use(middleware.auth())
  .use(middleware.role({ roles: [UserRole.EMPLOYE, UserRole.ADMIN] }))
