import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter,createRoutesFromElements, Route, RouterProvider} from 'react-router-dom'
import Layout from './Layout'
import Home from './components/Home'
import About from './components/About'
import Register from './components/RegisterForm'    
import Login from './components/LoginPage'
import AuthLayout from './AuthLayout'
import Verify from './components/verify'
import ResendEmail from './components/resendEmail'
const router=createBrowserRouter(
    createRoutesFromElements(
        <>
        <Route element={<Layout />} >
            <Route path='' element={<Home />}/>
            <Route path='about' element={<About />}/>
        </Route>
        <Route element={<AuthLayout />} >
            <Route path='register' element={<Register />}/>
            <Route path='login' element={<Login />}/>  
            <Route path='verify/:token' element={<Verify />} />
            <Route path='resend' element={<ResendEmail />} />

        </Route>
        </>
    )
)
createRoot(document.getElementById('root')).render(
    <RouterProvider router={router} />
)
