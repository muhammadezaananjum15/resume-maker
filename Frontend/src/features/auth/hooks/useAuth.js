import { useContext, useEffect } from "react";
import { AuthContext } from "../auth.context";
import { login, register, logout, getMe } from "../services/auth.api";

export const useAuth = () => {

    const context = useContext(AuthContext)
    const { user, setUser, loading, setLoading } = context

    const handleLogin = async ({ email, password }) => {
        setLoading(true)
        try {
            const data = await login({ email, password })
            if (data && data.user) {
                setUser(data.user)
            } else {
                throw new Error("Login failed")
            }
        } catch (err) {
            setLoading(false)
            throw err   // re-throw so Login.jsx can display the error
        }
        setLoading(false)
    }

    const handleRegister = async ({ username, email, password }) => {
        setLoading(true)
        try {
            const data = await register({ username, email, password })
            if (data && data.user) {
                setUser(data.user)
            } else {
                throw new Error("Registration failed")
            }
        } catch (err) {
            setLoading(false)
            throw err   // re-throw so Register.jsx can display the error
        }
        setLoading(false)
    }

    const handleLogout = async () => {
        setLoading(true)
        try {
            await logout()
            setUser(null)
        } catch {
            // Silently handle logout failure
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        const getAndSetUser = async () => {
            try {
                const data = await getMe()
                if (data && data.user) {
                    setUser(data.user)
                }
            } catch {
                // Not logged in — that's fine
            } finally {
                setLoading(false)
            }
        }
        getAndSetUser()
    }, [setLoading, setUser])

    return { user, loading, handleRegister, handleLogin, handleLogout }
}
