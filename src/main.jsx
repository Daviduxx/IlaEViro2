import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './styles/main.scss';
import App from './App.jsx'
import Login from './pages/Login.jsx'
import Admin from './pages/Admin.jsx'
import NotFound from './pages/NotFound.jsx';
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { AuthProvider } from './context/Authcontext.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import PaginaCambioPassword from './pages/PaginaCambioPassword.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App></App>
  },
  {
    path: '/login',
    element: <Login></Login>
  },
  {
    path: '/admin',
    element: (
      <ProtectedRoute>
        <Admin></Admin>
      </ProtectedRoute>
    )
  },
  {
    path: '/cambiapassword',
    element: (
      <ProtectedRoute>
        <PaginaCambioPassword></PaginaCambioPassword>
      </ProtectedRoute>
    )
  },
  {
    path: '/*',
    element: <NotFound></NotFound>
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
)
