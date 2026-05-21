import { useState } from "react"
import axios from "axios"
import { useNavigate, Link } from "react-router-dom"

export default function Register() {

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)

    const navigate = useNavigate()

    const handleRegister = async () => {

        try {

            if (!name || !email || !password) {
                return setError("All fields required")
            }

            setLoading(true)

            await axios.post("http://localhost:5000/api/auth/register",
                { name, email, password }
            )

            navigate("/")

        } catch (error: any) {

            setError(
                error?.response?.data?.message || "Something went wrong")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-900 via-green-800 to-slate-900">

            <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-8">

                <h1 className="text-3xl font-bold text-center text-white mb-2">
                    Create Account
                </h1>

                <p className="text-center text-gray-300 mb-6 text-sm">
                    Join and start chatting instantly
                </p>

                {error && (
                    <div className="bg-red-500/20 border border-red-400 text-red-200 p-2 rounded mb-4 text-sm">
                        {error}
                    </div>
                )}

                <input
                    type="text"
                    placeholder="Name"
                    className="w-full p-3 mb-4 rounded-lg bg-white/10 text-white placeholder-gray-300 border border-white/20 outline-none focus:ring-2 focus:ring-green-400"
                    onChange={(e) => {
                        setName(e.target.value)
                        setError("")
                    }}
                />

                <input
                    type="email"
                    placeholder="Email"
                    className="w-full p-3 mb-4 rounded-lg bg-white/10 text-white placeholder-gray-300 border border-white/20 outline-none focus:ring-2 focus:ring-green-400"
                    onChange={(e) => {
                        setEmail(e.target.value)
                        setError("")
                    }}
                />

                <input
                    type="password"
                    placeholder="Password"
                    className="w-full p-3 mb-5 rounded-lg bg-white/10 text-white placeholder-gray-300 border border-white/20 outline-none focus:ring-2 focus:ring-green-400"
                    onChange={(e) => {
                        setPassword(e.target.value)
                        setError("")
                    }}
                />

                <button
                    onClick={handleRegister}
                    disabled={loading}
                    className="w-full bg-green-500 hover:bg-green-600 transition text-white p-3 rounded-lg font-semibold disabled:opacity-50"
                >
                    {loading ? "Creating account..." : "Register"}
                </button>

                <p className="text-center text-sm text-gray-300 mt-5">
                    Already have an account?{" "}
                    <Link to="/" className="text-green-400 font-semibold">
                        Login
                    </Link>
                </p>

            </div>
        </div>
    )
}