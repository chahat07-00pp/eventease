import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Master from './User/Master'
import Index from './User/Index'
import About from './User/About'
import Categories from './User/Categories'
import Packages from './User/Packages'
import Gallery from './User/Gallery'
import Contact from './User/Contact'
import Register from './Authentication/Register'
import AdminLogin from './Authentication/AdminLogin'
import UserLogin from './User/UserLogin'
import Couple from './User/Couple'
import PackageDetails from './User/PackageDetails'
import Booking from './User/Booking'
import MyBookings from './User/MyBooking'
import AdminMaster from './Admin/AdminMaster'
import Dashboard from './Admin/Dashboard'
import AddCategories from './Admin/AddCategories'
import ManageCategories from './Admin/ManageCategories'
import UpdateCategory from './Admin/UpdateCategory'
import AddPackages from './Admin/AddPackages'
import ManagePackages from './Admin/ManagePackages'
import UpdatePackages from './Admin/UpdatePackages'
import ManageBookings from './Admin/ManageBooking'
import ApprovedBookings from './Admin/ApprovedBookings'
import RejectedBookings from './Admin/RejectedBookings'
import CustomerQueries from './Admin/CustomerQueries'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter >
        <Routes>
          <Route path='/' element={<Master />}>
            <Route path='/' element={<Index />} />
            <Route path='/about' element={<About />} />
            <Route path='/categories' element={<Categories />} />
            <Route path='/packages' element={<Packages />} />
            <Route path='/gallery' element={<Gallery />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/register' element={<Register />} />
            <Route path='/adminlogin' element={<AdminLogin />} />
            <Route path='/userlogin' element={<UserLogin />} />
            <Route path='/couple' element={<Couple />} />
            <Route path='/categorypackages/:id' element={<Couple />} />
            <Route path='/packagedetails/:id' element={<PackageDetails />} />
            <Route path='/book/:id' element={<Booking />} />
            <Route path='/mybookings' element={<MyBookings />} />

          </Route>
          <Route path='/admin' element={<AdminMaster />}>
            <Route path='/admin' element={<Dashboard />} />
            <Route path='/admin/addcategories' element={<AddCategories />} />
            <Route path='/admin/managecategories' element={<ManageCategories />} />
            <Route path='/admin/updatecategory/:id' element={<UpdateCategory />} />
            <Route path='/admin/addpackages' element={<AddPackages />} />
            <Route path='/admin/managepackages' element={<ManagePackages />} />
             <Route path='/admin/updatepackages/:id' element={<UpdatePackages />} />
              <Route path='/admin/managebookings' element={<ManageBookings />} />
              <Route path='/admin/approvedbookings' element={<ApprovedBookings />} />
               <Route path='/admin/rejectedbookings' element={<RejectedBookings />} />
                <Route path='/admin/customerqueries' element={<CustomerQueries />} />

          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
