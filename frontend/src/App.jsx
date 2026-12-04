import { BrowserRouter, Routes, Route, Navigate,Outlet } from 'react-router-dom'
import Login from './pages/Login'
import Signup from './pages/Signup'
import PatientDashboard from './pages/PatientDashboard'
import AdminDashboard from './pages/AdminDashboard'
import Navbar from './common/Navbar'
import DonorHome from './pages/DonorHome'


// Navbar + jo bhi page match ho (Outlet)
function PublicLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  )
}

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>

          {/* Navbar wale pages */}
          <Route element={<PublicLayout />}>
            <Route path="/donor-home" element={<DonorHome />} />
          </Route>

          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Signup />} />
          <Route path="/patient-dashboard" element={<PatientDashboard />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="/donor-home" element={<DonorHome />} />
        </Routes>
      </BrowserRouter>

    </>
  )
}

export default App
