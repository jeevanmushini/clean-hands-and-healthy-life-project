import { Navigate, Route, Routes } from 'react-router-dom'
import Footer from './components/Footer.jsx'
import Navbar from './components/Navbar.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import ReminderButton from './components/ReminderButton.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import { AuthProvider } from './context/AuthContext.jsx'

import Activities from './pages/Activities.jsx'
import Contact from './pages/Contact.jsx'
import FoodStorage from './pages/FoodStorage.jsx'
import Handwashing from './pages/Handwashing.jsx'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Profile from './pages/Profile.jsx'
import Resources from './pages/Resources.jsx'
import Signup from './pages/Signup.jsx'
import Tutorials from './pages/Tutorials.jsx'

import { useEffect } from 'react'
import { initHandwashReminder } from './utils/notifications.js'

function App() {
  useEffect(() => {
    initHandwashReminder()
  }, [])

  return (
    <AuthProvider>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 pt-16">
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/handwashing" element={<Handwashing />} />
            <Route path="/foodstorage" element={<FoodStorage />} />
            <Route path="/tutorials" element={<Tutorials />} />
            <Route path="/activities" element={<Activities />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
        <ReminderButton />
      </div>
    </AuthProvider>
  )
}

export default App
