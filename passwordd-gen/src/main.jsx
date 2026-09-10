import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider, createBrowserRouter, Navigate, createRoutesFromElements } from 'react-router-dom'
// import { BrowserRouter, Routes } from 'react-router-dom'
import { Route } from 'react-router-dom'

import './index.css'
import Layout from './components/Layout'
// import App from './App.jsx'
// import Home from './components/Home/Home'
// import About from './components/About/About'

import { Home, About, App, User, GitHub, ContextApiExample, Login, Profile } from './components/index.jsx'

// const router = createBrowserRouter([
//   {
//     path : '/',
//     element : <Layout />,
//     children: [
//       {
//         path: '/',
//         element: <Home />
//       },
//       {
//         path: '/generator',
//         element: <App />
//       },
//       {
//         path: '/about',
//         element: <About />
//       },
//       {
//         path: '/features',
//         element: <Navigate to="/#features"/>
//       }
//   ]
//   }
// ])

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="/generator" element={<App />} />
      <Route path="/about" element={<About />} />
      <Route path="/features" element={<Navigate to="/#features"/>} />
      <Route path="/user/:username" element={<User />} />
      <Route path="/github" element={<GitHub />} />
      <Route path="/context-api" element={<ContextApiExample />} />
      <Route path="/login" element={<Login />} />
      <Route path="/profile" element={<Profile />} />
    </Route>
  )
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)
// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <BrowserRouter>
//       <Header />
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/generator" element={<App />} />
//       </Routes>
//       <Footer />
//     </BrowserRouter>
//   </StrictMode>,
// )


// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <BrowserRouter>
//       <Header />
//       <Routes>
//         <Route path="/" element={<App />} />
//         {/* <Route path="/home" element={<Home />} /> */}
//         {/* <Route path="/about" element={<About />} /> */}
//         <Route path="/contact" element={<Contact />} />
//         {/* <Route path="/services" element={<Services />} /> */}
//         {/* <Route path="/login" element={<Login />} /> */}
//         <Route path="/signup" element={<Signup />} />
//       </Routes>
//       <Footer />
//     </BrowserRouter>
//   </StrictMode>,
// )
