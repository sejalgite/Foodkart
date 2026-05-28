import React from 'react'

import {
  BrowserRouter,
  Route,
  Routes,
  useLocation
} from 'react-router-dom'

/* USER PAGES */

import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Kart from './pages/Kart'

/* COMPONENTS */

import Nav1 from './pages/Nav1'
import Footer1 from './pages/Footer1'
import JoinUsButton from './pages/JoinUsButton'

/* VENDOR PAGES */

import VendorRegister from './vendor/VendorRegister'
import VendorDashboard from './vendor/VendorDashboard'
import VendorReviews from './vendor/VendorReviews'
import VendorOrders from './vendor/VendorOrders'

/* LAYOUT COMPONENT */

const Layout = () => {

  const location = useLocation()

  /* CHECK IF CURRENT PAGE IS VENDOR PAGE */

  const isVendorPage =
    location.pathname.includes("/vendor")

  return (
    <>

      {/* HIDE NAVBAR ON VENDOR PAGES */}

      {!isVendorPage && <Nav1 />}

      {/* ROUTES */}

      <Routes>

        {/* USER ROUTES */}

        <Route path="/" element={<Home />} />

        <Route path="/About" element={<About />} />

        <Route path="/Contact" element={<Contact />} />

        <Route path="/Kart" element={<Kart />} />

        {/* VENDOR ROUTES */}

        <Route
          path="/vendor-register"
          element={<VendorRegister />}
        />

        <Route
          path="/vendor-dashboard"
          element={<VendorDashboard />}
        />

        <Route
  path="/vendor-reviews"
  element={<VendorReviews />}
/>

<Route
  path="/vendor-orders"
  element={<VendorOrders />}
/>

      </Routes>

      {/* HIDE JOIN BUTTON ON VENDOR PAGES */}

      {!isVendorPage && <JoinUsButton />}

      {/* HIDE FOOTER ON VENDOR PAGES */}

      {!isVendorPage && <Footer1 />}

    </>
  )
}


/* APP COMPONENT */

const App = () => {
  return (

    <BrowserRouter>

      <Layout />

    </BrowserRouter>

  )
}

export default App