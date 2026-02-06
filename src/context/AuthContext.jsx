import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

export const useAuth = () => {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    // Check localStorage on mount
    useEffect(() => {
        const storedUser = localStorage.getItem('spiritual_tourism_user')
        if (storedUser) {
            setUser(JSON.parse(storedUser))
        }
        setLoading(false)
    }, [])

    // Register a new user
    const register = (name, email, password) => {
        // Get existing users from localStorage
        const users = JSON.parse(localStorage.getItem('spiritual_tourism_users') || '[]')

        // Check if email already exists
        if (users.find(u => u.email === email)) {
            return { success: false, error: 'Email already registered' }
        }

        // Create new user
        const newUser = {
            id: Date.now().toString(),
            name,
            email,
            password, // In a real app, this would be hashed
            createdAt: new Date().toISOString()
        }

        // Save to users list
        users.push(newUser)
        localStorage.setItem('spiritual_tourism_users', JSON.stringify(users))

        // Log them in
        const userData = { id: newUser.id, name: newUser.name, email: newUser.email }
        localStorage.setItem('spiritual_tourism_user', JSON.stringify(userData))
        setUser(userData)

        return { success: true }
    }

    // Login existing user
    const login = (email, password) => {
        const users = JSON.parse(localStorage.getItem('spiritual_tourism_users') || '[]')
        const foundUser = users.find(u => u.email === email && u.password === password)

        if (!foundUser) {
            return { success: false, error: 'Invalid email or password' }
        }

        const userData = { id: foundUser.id, name: foundUser.name, email: foundUser.email }
        localStorage.setItem('spiritual_tourism_user', JSON.stringify(userData))
        setUser(userData)

        return { success: true }
    }

    // Logout
    const logout = () => {
        localStorage.removeItem('spiritual_tourism_user')
        setUser(null)
    }

    const value = {
        user,
        loading,
        register,
        login,
        logout,
        isAuthenticated: !!user
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}
