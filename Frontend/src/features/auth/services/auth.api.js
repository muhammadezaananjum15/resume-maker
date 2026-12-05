import axios from "axios"

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "",
    withCredentials: true
})

export async function register({ username, email, password }) {
    const response = await api.post('/api/auth/register', {
        username, email, password
    })

    // A frontend-only Vercel project can rewrite /api/* to index.html and
    // return HTTP 200. Treat that as a deployment routing error instead of
    // letting the UI report an unhelpful generic registration failure.
    if (!response.data || typeof response.data !== "object" || !response.data.user) {
        throw new Error("The account service is not connected. Please try again later.")
    }

    return response.data
}

export async function login({ email, password }) {
    const response = await api.post("/api/auth/login", {
        email, password
    })
    return response.data
}

export async function logout() {
    const response = await api.get("/api/auth/logout")
    return response.data
}

export async function getMe() {
    try {
        const response = await api.get("/api/auth/get-me")
        return response.data
    } catch {
        // getMe fails when not logged in — that is expected, return null silently
        return null
    }
}
