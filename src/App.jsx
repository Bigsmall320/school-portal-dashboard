import { Routes, Route } from 'react-router-dom'
import ProtectedRoute from './components/protectedRoute.jsx'
import AppLayout from './components/layout/AppLayout.jsx'
import Login from './pages/Login.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Settings from './pages/Settings.jsx'
import NotFound from './pages/NotFound.jsx'
import Financials from './pages/Financials.jsx'
import Accommodation from './pages/Accommodation.jsx'
import UnitRegistration from  './pages/UnitRegistration.jsx'
import Results from './pages/Results.jsx'

// Route table for the whole app.
// Everything nested under AppLayout renders inside its <Outlet/> (sidebar + header stay put).
export default function App() {
  return (
    <Routes>
      <Route index element={<Login />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="financials" element={<Financials />} />
          <Route path="academics/unit-registration" element={<UnitRegistration />} />
          <Route path="academics/provisional-results" element={<Results />} />
          <Route path="accommodation" element={<Accommodation />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
