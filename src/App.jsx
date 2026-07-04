import React from 'react'
import Home from './components/Home'
import Profile from './components/Profile'
import About from './components/About'
import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import Navbar from './components/Navbar'
import Family from './components/Family'

const App = () => {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <div>
        <Navbar />
        <Home />
        </div>,
    },
    {
      path: '/about',
      element: <div>
        <Navbar />
        <About />
      </div>,
    },
    {
      path: '/about/:id',
      element: <div>
        <Navbar />
        <Family  />
      </div>,
    },
    {
      path: '/profile',
      element: <div>
        <Navbar />
        <Profile />
      </div>,
    },
  ]);

  return (
    <div>
      <RouterProvider router={router} />
    </div>
  )
}

export default App