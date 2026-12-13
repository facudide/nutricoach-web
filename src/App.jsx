import { Provider } from 'react-redux'
import { BrowserRouter, Route, Routes } from 'react-router'
import { ToastContainer } from 'react-toastify'
import { store } from './store/store'
import ProtectedRoute from './components/ProtectedRoute'
import { ProtectedRouteHOC } from './components/ProtectedRouteHOC'
import HomeRedirect from './components/HomeRedirect'
import Container from './components/Container'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import TrainerHome from './pages/TrainerHome'
import AdminHome from './pages/AdminHome'
import Exercises from './pages/Exercises'
import Recipes from './pages/Recipes'
import NewRecipe from './pages/NewRecipe'
import RecipeDetails from './pages/RecipeDetails'
import Trainers from './pages/Trainers'
import RoutinesClient from './pages/RoutinesClient'
import MyClients from './pages/MyClients'
import Routines from './pages/Routines'
import NewRoutine from './pages/NewRoutine'
import RoutineDetails from './pages/RoutineDetails'
import Profile from './pages/Profile'
import Categories from './pages/Categories'
import AdminUsers from './pages/AdminUsers'
import NotFound from './pages/NotFound'

// Los HOC se arman UNA sola vez, acá afuera. Si se armaran dentro del render,
// React vería un componente nuevo en cada render y desmontaría la page (perdería su estado).
const ClientDashboard = ProtectedRouteHOC(Dashboard, ['client'])
const ClientRecipes = ProtectedRouteHOC(Recipes, ['client'])
const ClientNewRecipe = ProtectedRouteHOC(NewRecipe, ['client'])
const ClientRecipeDetails = ProtectedRouteHOC(RecipeDetails, ['client'])
const ClientTrainers = ProtectedRouteHOC(Trainers, ['client'])
const ClientRoutines = ProtectedRouteHOC(RoutinesClient, ['client'])

const TrainerDashboard = ProtectedRouteHOC(TrainerHome, ['trainer'])
const TrainerMyClients = ProtectedRouteHOC(MyClients, ['trainer'])
const TrainerRoutines = ProtectedRouteHOC(Routines, ['trainer'])
const TrainerNewRoutine = ProtectedRouteHOC(NewRoutine, ['trainer'])
const TrainerProfile = ProtectedRouteHOC(Profile, ['trainer'])

// Detalle de rutina: lo ven el cliente (lectura) y el entrenador (puede editar)
const SharedRoutineDetails = ProtectedRouteHOC(RoutineDetails, ['client', 'trainer'])

const AdminDashboard = ProtectedRouteHOC(AdminHome, ['admin'])
const AdminCategories = ProtectedRouteHOC(Categories, ['admin'])
const AdminManageUsers = ProtectedRouteHOC(AdminUsers, ['admin'])

const App = () => {

  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          {/* Publicas: cada page trae su propia pantalla completa */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Wrapper de seguridad: sin sesion manda a /login. Los roles los controla cada HOC */}
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<Container />}>

              {/* "/" solo redirige: cada rol cae en su pagina de inicio */}
              <Route path="/" element={<HomeRedirect />} />

              {/* Todos los roles */}
              <Route path="/exercises" element={<Exercises />} />

              {/* Cliente */}
              <Route path="/dashboard" element={<ClientDashboard />} />
              <Route path="/recipes" element={<ClientRecipes />} />
              <Route path="/recipes/new" element={<ClientNewRecipe />} />
              <Route path="/recipes/:id" element={<ClientRecipeDetails />} />
              <Route path="/trainers" element={<ClientTrainers />} />
              <Route path="/my-routines" element={<ClientRoutines />} />

              {/* Entrenador */}
              <Route path="/trainer" element={<TrainerDashboard />} />
              <Route path="/myClients" element={<TrainerMyClients />} />
              <Route path="/routines" element={<TrainerRoutines />} />
              <Route path="/routines/new" element={<TrainerNewRoutine />} />
              <Route path="/profile" element={<TrainerProfile />} />

              {/* Cliente y entrenador */}
              <Route path="/routines/:id" element={<SharedRoutineDetails />} />

              {/* Admin */}
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/categories" element={<AdminCategories />} />
              <Route path="/adminUsers" element={<AdminManageUsers />} />

            </Route>
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
      <ToastContainer position="bottom-right" autoClose={5000} theme="colored" />
    </Provider>
  )
}

export default App
