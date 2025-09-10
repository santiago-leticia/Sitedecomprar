
import './index.css'
import App from './App.tsx'
import { createBrowserRouter, RouterProvider} from 'react-router-dom'
import Error from './routes/Error/index.tsx'
import Home from './routes/Home/index.tsx'
import Aparelhos from './routes/Aparelhos/index.tsx'
import VisualizarAparelhos from './routes/VisualizarAparelhos/index.tsx'
import { createRoot } from 'react-dom/client'
import { StrictMode } from 'react'
const router= createBrowserRouter([
  {
    path:"/",
    element:<App/>,
    errorElement:<Error/>,
    children:[
      {
        path:"/",
        element:<Home/>
      },
      {
        path:"/aparelhos",
        element: <Aparelhos/>
      },
      {
        path:"/aparelhos/visualizar/:id",
        element: <VisualizarAparelhos/>
      }
    ]
  }
]
)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>
)