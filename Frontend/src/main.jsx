import { createRoot } from 'react-dom/client'
import"./style.scss"
import { AuthProvider } from './features/auth/auth.context.jsx'
import { RouterProvider } from 'react-router'
import { router } from './app.routes.jsx'

createRoot(document.getElementById('root')).render(
  <AuthProvider>
    <RouterProvider router={router}/>
  </AuthProvider>
)
