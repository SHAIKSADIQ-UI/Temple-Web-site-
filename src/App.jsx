import { Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import HomePage from './pages/HomePage'
import TempleDetailsPage from './pages/TempleDetailsPage'
import TourPackagesPage from './pages/TourPackagesPage'
import PackageDetailsPage from './pages/PackageDetailsPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import NotFoundPage from './pages/NotFoundPage'

function App() {
    return (
        <div className="min-h-screen flex flex-col bg-background-light">
            <Navbar />
            <main className="flex-1">
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/temples/:id" element={<TempleDetailsPage />} />
                    <Route path="/packages" element={<TourPackagesPage />} />
                    <Route path="/packages/:id" element={<PackageDetailsPage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                </Routes>
            </main>
            <Footer />
        </div>
    )
}

export default App
