import { useState } from "react"
import axios from "axios"
import { useNavigate, Link } from "react-router-dom"

export default function Login() {

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)

    const navigate = useNavigate()

    const handleLogin = async () => {

        try {

            if (!email || !password) {
                return alert("All fields required")
            }

            setLoading(true)

            const res = await axios.post(
                "http://localhost:5000/api/auth/login",
                { email, password }
            )

            const user = res.data?.user

            const username =
                user?.name ||
                user?.email?.split("@")[0] ||
                "Anonymous"

            localStorage.setItem("username", username)
            localStorage.setItem("token", res.data?.token)

            navigate("/chat")

        } catch (error) {
            alert("Invalid credentials")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">

            <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-8">

                <h1 className="text-3xl font-bold text-center text-white mb-2">
                    Welcome Back
                </h1>

                <p className="text-center text-gray-300 mb-6 text-sm">
                    Login to continue chatting
                </p>

                <input
                    type="email"
                    placeholder="Email"
                    className="w-full p-3 mb-4 rounded-lg bg-white/10 text-white placeholder-gray-300 border border-white/20 outline-none focus:ring-2 focus:ring-blue-400"
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    className="w-full p-3 mb-5 rounded-lg bg-white/10 text-white placeholder-gray-300 border border-white/20 outline-none focus:ring-2 focus:ring-blue-400"
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button
                    onClick={handleLogin}
                    disabled={loading}
                    className="w-full bg-blue-500 hover:bg-blue-600 transition text-white p-3 rounded-lg font-semibold disabled:opacity-50"
                >
                    {loading ? "Logging in..." : "Login"}
                </button>

                <p className="text-center text-sm text-gray-300 mt-5">
                    Don’t have an account?{" "}
                    <Link to="/register" className="text-blue-400 font-semibold">
                        Create one
                    </Link>
                </p>

            </div>
        </div>
    )
}