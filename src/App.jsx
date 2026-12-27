
import { Routes, Route, Navigate } from 'react-router-dom'
import AdminLogin from './pages/AdminLogin'
import ProtectedRoute from './ProtectedRoute'
import AdminLayout from './AdminLayout'
import Dashboard from './pages/Dashboard'
import Lawyers from './pages/lawyers/Lawyers'
import LawyerDetails from './pages/lawyers/LawyerDetails'

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<AdminLogin />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<AdminLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/lawyers" element={<Lawyers />} />
          <Route path="/lawyers/:id" element={<LawyerDetails />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
