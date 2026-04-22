import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import AboutPage from './pages/AboutPage'
import AdminPage from './pages/AdminPage'
import AdmissionsPage from './pages/AdmissionsPage'
import ContactPage from './pages/ContactPage'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'
import ProgramsPage from './pages/ProgramsPage'
import UserPortalPage from './pages/UserPortalPage'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-dvh bg-[#fcfcfa]">
        <div className="pointer-events-none fixed inset-0 -z-10">
          <div className="absolute left-1/2 top-[-180px] h-[520px] w-[920px] -translate-x-1/2 rounded-full bg-gradient-to-br from-[#d4af37]/18 via-white to-[#0b2a52]/8 blur-3xl" />
          <div className="absolute bottom-[-220px] left-[-180px] h-[520px] w-[520px] rounded-full bg-gradient-to-tr from-[#0b2a52]/8 via-[#1f4f88]/8 to-[#d4af37]/12 blur-3xl" />
        </div>
        <Navbar />
        <main className="md:pl-72">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/programs" element={<ProgramsPage />} />
            <Route path="/admissions" element={<AdmissionsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/portal" element={<UserPortalPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/admin-login" element={<Navigate to="/admin" replace />} />
            <Route path="/home" element={<Navigate to="/" replace />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <div className="md:pl-72">
          <Footer />
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App
