import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const LoginPage = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const { login } = useAuth()
    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault()
        setError('')
        setLoading(true)

        const result = login(email, password)

        if (result.success) {
            navigate('/')
        } else {
            setError(result.error)
        }
        setLoading(false)
    }

    return (
        <div className="min-h-[calc(100vh-200px)] flex items-center justify-center p-4">
            {/* Background Decoration */}
            <div className="fixed inset-0 z-0 pointer-events-none opacity-30"
                style={{ background: 'radial-gradient(circle at 50% 0%, #13ec13 0%, transparent 40%)' }}
            />

            <div className="w-full max-w-md relative z-10">
                {/* Login Card */}
                <div className="bg-white rounded-xl shadow-xl border border-border-light overflow-hidden">
                    <div className="p-8 sm:p-10">
                        {/* Header */}
                        <div className="text-center mb-8">
                            <h1 className="text-2xl sm:text-3xl font-bold text-text-main mb-2">Journey Within</h1>
                            <p className="text-text-muted text-sm">Sign in to access your pilgrimage plans</p>
                        </div>

                        {/* Error Message */}
                        {error && (
                            <div className="mb-6 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
                                {error}
                            </div>
                        )}

                        {/* Google Button (Demo - just visual) */}
                        <button
                            type="button"
                            className="w-full h-12 rounded-lg bg-background-light hover:bg-border-light border border-border-light flex items-center justify-center gap-3 transition-colors mb-6"
                        >
                            <svg className="w-5 h-5" viewBox="0 0 24 24">
                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.84z" fill="#FBBC05" />
                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                            </svg>
                            <span className="text-sm font-bold">Continue with Google</span>
                        </button>

                        {/* Divider */}
                        <div className="relative flex items-center mb-6">
                            <div className="flex-grow border-t border-border-light" />
                            <span className="mx-4 text-text-muted text-xs uppercase tracking-wider font-semibold">Or continue with email</span>
                            <div className="flex-grow border-t border-border-light" />
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wider text-text-main mb-1.5" htmlFor="email">
                                    Email Address
                                </label>
                                <div className="relative">
                                    <span className="material-symbols-outlined absolute left-3 top-3 text-gray-400">mail</span>
                                    <input
                                        id="email"
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="you@example.com"
                                        className="input input-with-icon"
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <div className="flex justify-between items-center mb-1.5">
                                    <label className="text-xs font-semibold uppercase tracking-wider text-text-main" htmlFor="password">
                                        Password
                                    </label>
                                    <a href="#" className="text-xs font-medium text-primary hover:text-primary-hover">Forgot Password?</a>
                                </div>
                                <div className="relative">
                                    <span className="material-symbols-outlined absolute left-3 top-3 text-gray-400">lock</span>
                                    <input
                                        id="password"
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="••••••••"
                                        className="input input-with-icon"
                                        required
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="btn-primary w-full flex items-center justify-center gap-2"
                            >
                                <span>Log In</span>
                                <span className="material-symbols-outlined text-lg">arrow_forward</span>
                            </button>
                        </form>

                        {/* Footer Link */}
                        <div className="text-center mt-6">
                            <p className="text-sm text-text-muted">
                                Don't have an account?{' '}
                                <Link to="/register" className="font-bold text-text-main hover:text-primary underline">
                                    Create an account
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>

                {/* Trust Badges */}
                <div className="mt-8 flex justify-center gap-6 opacity-60">
                    <div className="flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-sm text-green-700">verified_user</span>
                        <span className="text-xs font-medium text-green-800">Secure SSL</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-sm text-green-700">temple_hindu</span>
                        <span className="text-xs font-medium text-green-800">Official Partner</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default LoginPage
