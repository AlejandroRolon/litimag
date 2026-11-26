import { createRouter, createWebHashHistory } from 'vue-router'
import PagePrincipal from '../components/PaginaPrincipal/PagePrincipal.vue'
import InicioSesion from '../components/InicioSesion/InicioSesion.vue'
import RegisterComponent from '../components/Registro/RegisterComponent.vue'
import RecuperarComponent from '@/components/RecuperarClave/RecuperarComponent.vue'
import ReservaComponent from '@/components/Reservar/ReservaComponent.vue'
import DashPagePrincipal from '@/components/Dashboard/DashPagePrincipal.vue'
import TournamentsComponent from '@/components/Dashboard/TournamentsComponent.vue'
import RankingComponent from '@/components/Dashboard/RankingComponent.vue'
import TheTournamentsComponent from '@/components/Dashboard/TheTournamentsComponent.vue'
import PerfilComponent from '@/components/MiPerfil/PerfilComponent.vue'
import CarnetDigitalComponent from '@/components/Carnet/CarnetDigitalComponent.vue'
import CarnetVerificacionComponent from '@/components/Carnet/CarnetVerificacionComponent.vue'
import PrincipalAdmin from '@/components/DashboardAdmin/PrincipalAdmin.vue'
import AfiliacionesAdmin from '@/components/DashboardAdmin/AfiliacionesAdmin.vue'
import DetallesAfiliaciones from '@/components/DashboardAdmin/DetallesAfiliaciones.vue'
import ReservasAdmin from '@/components/DashboardAdmin/ReservasAdmin.vue'
import Reservaciones from '@/components/DashboardAdmin/Reservaciones.vue'
import BusinessComponent from '@/components/DashboardAdmin/BusinessComponent.vue'
import ClubesComponent from '@/components/DashboardAdmin/ClubesComponent.vue'
import ClubesEdit from '@/components/DashboardAdmin/ClubesEdit.vue'
import ClubesCrear from '@/components/DashboardAdmin/ClubesCrear.vue'
import ClubesVer from '@/components/DashboardAdmin/ClubesVer.vue'
import DetalleUsuarioClub from '@/components/DashboardAdmin/DetalleUsuarioClub.vue'
import EditarUsuario from '@/components/DashboardAdmin/EditarUsuario.vue'
import RegistrarArma from '@/components/DashboardAdmin/RegistrarArma.vue'
import CarnetUsuario from '@/components/DashboardAdmin/CarnetUsuario.vue'
import GestionVentas from '@/components/DashboardAdmin/GestionVentas.vue'
import SaldoPendiente from '@/components/DashboardAdmin/SaldoPendiente.vue'
import CategoriaComponent from '@/components/DashboardAdmin/CategoriaComponent.vue'
import CrearCategoria from '@/components/DashboardAdmin/CrearCategoria.vue'
import ProductoComponent from '@/components/DashboardAdmin/ProductoComponent.vue'
import NuevoProducto from '@/components/DashboardAdmin/NuevoProducto.vue'
import EditarProducto from '@/components/DashboardAdmin/EditarProducto.vue'
import GestionVentasComponent from '@/components/DashboardAdmin/GestionVentasComponent.vue'
import NuevaVenta from '@/components/DashboardAdmin/NuevaVenta.vue'
import GestionUsuarioComponent from '@/components/DashboardAdmin/GestionUsuarioComponent.vue'
import CrearUsuario from '@/components/DashboardAdmin/CrearUsuario.vue'
import AdministracionCarnets from '@/components/DashboardAdmin/AdministracionCarnets.vue'
import EstadisticasCarnets from '@/components/DashboardAdmin/EstadisticasCarnets.vue'
import RegistroArmaComponent from '@/components/DashboardAdmin/RegistroArmaComponent.vue'
import DetalleArma from '@/components/DashboardAdmin/DetalleArma.vue'
import ArmasUsuarios from '@/components/DashboardAdmin/ArmasUsuarios.vue'
import EditarArma from '@/components/DashboardAdmin/EditarArma.vue'
import CrearTorneo from '@/components/DashboardAdmin/CrearTorneo.vue'
import GestionTorneo from '@/components/DashboardAdmin/GestionTorneo.vue'
import DetalleTorneo from '@/components/DashboardAdmin/DetalleTorneo.vue'
import EditarTorneo from '@/components/DashboardAdmin/editarTorneo.vue'
import RankingTorneo from '@/components/DashboardAdmin/RankingTorneo.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: PagePrincipal
  },
  {
    path: '/login',
    name: 'Login',
    component: InicioSesion
  },

  {
    path: '/register',
    name: 'Register',
    component: RegisterComponent
  },

  {
    path: '/recoverPassword',
    name: 'Recuperar',
    component: RecuperarComponent
  },

  {
    path: '/reservar',
    name: 'Reservar',
    component: ReservaComponent
  },

  {
    path: '/dashboard',
    name: 'Dashboard',
    component: DashPagePrincipal
  },

  {
    path: '/torneos',
    name: 'Torneos',
    component: TournamentsComponent
  },

  {
    path: '/ranking',
    name: 'Ranking',
    component: RankingComponent
  },

  {
    path: '/mis-torneos',
    name: 'MisTorneos',
    component: TheTournamentsComponent
  },

  {
    path: '/profile',
    name: 'Profile',
    component: PerfilComponent
  },

  {
    path: '/carnet',
    name: 'Carnet',
    component: CarnetDigitalComponent
  },

  {
    path: '/carnet-verificacion',
    name: 'CarnetVerificacion',
    component: CarnetVerificacionComponent
  },

  {
    path: '/dashboardAdmin',
    name: 'DashboardAdmin',
    component: PrincipalAdmin
  },

  {
    path: '/afiliaciones',
    name: 'Afiliaciones',
    component: AfiliacionesAdmin
  },

  {
    path: '/detalleAfiliaciones',
    name: 'DetalleAfiliaciones',
    component: DetallesAfiliaciones
  },



  {
    path: '/carnetUsuario',
    name: 'CarnetUsuario',
    component: CarnetUsuario
  },


  {
    path: '/usuarios/gestion',
    name: 'GestionUsuario',
    component: GestionUsuarioComponent
  },

  {
    path: '/crearUsuario',
    name: 'CrearUsuario',
    component: CrearUsuario
  },

  {
    path: '/usuarios/carnets',
    name: 'Carnets',
    component: AdministracionCarnets
  },

   {
    path: '/estadisticaCarnet',
    name: 'EstadisticaCarnet',
    component: EstadisticasCarnets
  },

  {
    path: '/usuarios/armas',
    name: 'RegistroArmaComponent',
    component: RegistroArmaComponent
  },

  {
    path: '/detalleArma',
    name: 'DetalleArma',
    component: DetalleArma
  },

  {
    path:'/armaUsuario',
    name: 'ArmaUsuaro',
    component: ArmasUsuarios
  },

  {
    path:'/editarArma',
    name: 'EditarArma',
    component: EditarArma
  },

  {
    path: '/registroArmas',
    name: 'RegistroArmas',
    component: RegistrarArma
  },

  {
    path: '/torneos/gestion',
    name: 'GestionTorneo',
    component: GestionTorneo
  },

  {
    path: '/detalleTorneo',
    name: 'DetalleTorneo',
    component: DetalleTorneo
  },

  {
    path: '/torneos/crear',
    name: 'CrearTorneo',
    component: CrearTorneo
  },

  {
    path: '/editarTorneo',
    name: 'EditarTorneo',
    component: EditarTorneo
  },

  {
    path: '/torneos/ranking',
    name: 'RankingTorneo',
    component: RankingTorneo
  },

  {
    path: '/clubes',
    name: 'Clubes',
    component: ClubesComponent
  },

  {
    path: '/verClub',
    name: 'VerClub',
    component: ClubesVer
  },

  {
    path: '/detalleUsuario',
    name: 'DetalleUsuario',
    component: DetalleUsuarioClub
  },

   {
    path: '/editarUsuario',
    name: 'EditarUsuario',
    component: EditarUsuario
  },

  {
    path: '/editarClub',
    name: 'EditarClub',
    component: ClubesEdit
  },

  {
    path: '/crearClub',
    name: 'CrearClub',
    component: ClubesCrear
  },

  {
    path: '/reservasAdmin',
    name: 'ReservasAdmin',
    component: ReservasAdmin
  },

  {
    path: '/reservaciones',
    name: 'Reservaciones',
    component: Reservaciones
  },

  {
    path: '/ventas/gestion',
    name: 'GestionVentas',
    component: GestionVentasComponent
  },

   {
    path: '/nuevaVenta',
    name: 'NuevaVenta',
    component: NuevaVenta
  },

  {
    path: '/ventas/categorias',
    name: 'CategoriaComponent',
    component: CategoriaComponent
  },

  {
    path: '/crearCategoria',
    name: 'CrearCategoria',
    component: CrearCategoria
  },

  {
    path: '/ventas/productos',
    name: 'Productos',
    component: ProductoComponent
  },

   
  {
    path: '/nuevoProducto',
    name: 'NuevoProducto',
    component: NuevoProducto
  },

  {
    path: '/editarProducto',
    name: 'EditarProducto',
    component: EditarProducto
  },

  {
    path: '/ventas/saldos',
    name: 'SaldoPendiete',
    component: SaldoPendiente
  },

  {
    path: '/ventas/reportes',
    name: 'ReportesVentas',
    component: GestionVentas
  },



  {
    path: '/business',
    name: 'Business',
    component: BusinessComponent
  },


]

const router = createRouter({
  history: createWebHashHistory('/'),
  routes
})

export default router
