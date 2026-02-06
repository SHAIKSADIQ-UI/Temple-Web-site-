import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const RegisterPage = () => {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const { register } = useAuth()
    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault()
        setError('')

        if (password.length < 8) {
            setError('Password must be at least 8 characters')
            return
        }

        setLoading(true)
        const result = register(name, email, password)

        if (result.success) {
            navigate('/')
        } else {
            setError(result.error)
        }
        setLoading(false)
    }

    return (
        <div className="min-h-screen flex">
            {/* Left Side: Form */}
            <div className="flex-1 flex flex-col justify-center px-6 py-12 lg:px-20 xl:px-32 bg-background-light relative z-10">
                {/* Logo */}
                <div className="flex items-center gap-3 mb-10">
                    <div className="w-8 h-8 text-primary">
                        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
                            <path d="M24 4C25.7818 14.2173 33.7827 22.2182 44 24C33.7827 25.7818 25.7818 33.7827 24 44C22.2182 33.7827 14.2173 25.7818 4 24C14.2173 22.2182 22.2182 14.2173 24 4Z" fill="currentColor" />
                        </svg>
                    </div>
                    <h2 className="text-xl font-bold text-text-main">Spiritual Journeys</h2>
                </div>

                {/* Content */}
                <div className="w-full max-w-md mx-auto lg:mx-0">
                    <h1 className="text-3xl md:text-4xl font-bold text-text-main mb-3">
                        Begin Your Spiritual Journey
                    </h1>
                    <p className="text-text-muted text-base mb-8">
                        Create an account to join our community and explore sacred destinations around the world.
                    </p>

                    {/* Error Message */}
                    {error && (
                        <div className="mb-6 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
                            {error}
                        </div>
                    )}

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block text-sm font-medium text-text-main mb-2">Full Name</label>
                            <div className="relative">
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Enter your full name"
                                    className="input pr-10"
                                    required
                                />
                                <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl">person</span>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-text-main mb-2">Email Address</label>
                            <div className="relative">
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="name@example.com"
                                    className="input pr-10"
                                    required
                                />
                                <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl">mail</span>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-text-main mb-2">Password</label>
                            <div className="relative">
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Create a password"
                                    className="input pr-10"
                                    required
                                />
                                <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl">visibility_off</span>
                            </div>
                            <p className="text-xs text-text-muted mt-2">Must be at least 8 characters.</p>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="btn-primary w-full mt-2"
                        >
                            Create Account
                        </button>
                    </form>

                    {/* Divider */}
                    <div className="relative flex items-center my-6">
                        <div className="flex-grow border-t border-border-light" />
                        <span className="mx-4 text-text-muted text-sm">Or continue with</span>
                        <div className="flex-grow border-t border-border-light" />
                    </div>

                    {/* Google Button */}
                    <button className="w-full h-12 rounded-lg bg-white border border-border-light hover:bg-gray-50 flex items-center justify-center gap-3 transition-colors">
                        <svg className="w-5 h-5" viewBox="0 0 24 24">
                            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                        </svg>
                        Continue with Google
                    </button>

                    {/* Footer Link */}
                    <div className="mt-8 text-center">
                        <p className="text-text-muted text-sm">
                            Already have an account?{' '}
                            <Link to="/login" className="font-semibold text-text-main hover:text-primary underline">Log in</Link>
                        </p>
                    </div>
                </div>
            </div>

            {/* Right Side: Image */}
            <div className="hidden lg:block lg:w-1/2 relative overflow-hidden bg-gray-900">
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/60 z-10" />
                <div className="absolute inset-0 bg-primary/10 z-10 mix-blend-overlay" />
                <img
                    src="https://images.unsplash.com/photo-1544006659-f0b21884ce1d?w=1920&q=80"
                    alt="Temple in misty mountains"
                    className="absolute inset-0 w-full h-full object-cover opacity-90"
                />

                {/* Testimonial Card */}
                <div className="absolute bottom-12 left-12 right-12 z-20">
                    <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-xl p-6 shadow-2xl">
                        <div className="flex gap-1 mb-2">
                            {[...Array(5)].map((_, i) => (
                                <span key={i} className="material-symbols-outlined text-primary text-sm">star</span>
                            ))}
                        </div>
                        <p className="text-white text-lg font-medium mb-4">
                            "This platform helped me find the peace I was looking for. The pilgrimage to Kyoto was a life-changing experience."
                        </p>
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white text-xs font-bold">
                                AL
                            </div>
                            <div>
                                <span className="text-white text-sm font-semibold block">Ananya L.</span>
                                <span className="text-white/60 text-xs">Spiritual Traveler</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default RegisterPage
