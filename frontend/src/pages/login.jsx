import axios from "axios"
import { useState, useContext } from "react"
import { useNavigate, Link } from "react-router-dom"
import { UserContext } from "../context/userContext.jsx"
import { sendEmail } from "../config/mailJS.config.otp.jsx"
import "../styles/login.css"
import toast from "react-hot-toast"

function Login() {
    const [input, setInput] = useState({})
    const [forgetEmail, setForgetEmail] = useState()
    const [loading, setLoading] = useState(false)
    const [isForget, setForget] = useState(false)
    const [verify, setVerify] = useState(false)
    const [otp, setOtp] = useState()

    const { setUser } = useContext(UserContext)
    const navigate = useNavigate()

    async function handleLogin() {
        try {
            setLoading(true)
            const payload = input

            const res = await axios.post(`${import.meta.env.VITE_API_URL}/auth/login`, payload, {
                withCredentials: true
            })

            if (!res) { return console.log(res.data.message) }

            const userData = {
                user_id: res.data.userId,
                email: res.data.email,
                name: res.data.name,
                isVerified: res.data.isVerified
            }

            setUser(userData)

            if (userData.isVerified == false) {
                sendEmail()
                setVerify(true)
            } else {
                toast.success('Login Berhasil')
                navigate("/")
            }

            console.log(res.data.message)
        } catch (error) {
            toast.error('Password atau Email Salah')
            console.log(error.response.data.message)
        } finally {
            setInput({})
            setLoading(false)
        }
    }

    function handleForget() {
        try {
            sendEmail(forgetEmail)
            setVerify(true)
        } catch (error) {
            console.log(error.response.data.message)
        } finally {
            setOtp({})
        }
    }

    async function handleVerify() {
        try {
            if (!forgetEmail) {
                const res = await axios.post(`${import.meta.env.VITE_API_URL}/auth/verification`, { code: otp }, { withCredentials: true })
                if (!res) { return console.log(res.data.message) }

                const userData = {
                    user_id: res.data.userId,
                    email: res.data.email,
                    name: res.data.name,
                    isVerified: res.data.isVerified
                }

                setUser(userData)

                navigate("/")
            } else {
                const res = await axios.post(`${import.meta.env.VITE_API_URL}/auth/recover`, {
                    email: forgetEmail,
                    vCode: otp
                }, { withCredentials: true })

                if (!res) { return console.log(res.data.message) }

                const userData = {
                    user_id: res.data.userId,
                    email: res.data.email,
                    name: res.data.name,
                    isVerified: res.data.isVerified
                }

                setUser(userData)
                navigate("/dashboard")
            }
        } catch (error) {
            console.log(error.response.data.message)
        }
    }

    return (
        <>
            <div className="min-h-screen flex">
                <div className="flex-1">
                    <div className="flex justify-center items-center min-h-screen px-4">
                        {
                            // forget
                            isForget && !verify && (
                                <div className="flex flex-col gap-5 w-full max-w-md lg:max-w-lg">
                                    <div className="flex flex-col items-center gap-1">
                                        <h1 className="text-3xl sm:text-5xl font-semibold text-center">Masukkan Email Anda</h1>
                                        <h2 className="text-center text-sm sm:text-base">Kami Akan Mengirim Kode OTP Pada Email Anda</h2>
                                        <h2 className="font-bold text-center text-sm sm:text-base">Harap Jaga Kerahasiaan Kode Anda</h2>
                                    </div>

                                    <div className="flex gap-3">
                                        <div className="flex flex-col flex-1 gap-2">
                                            <h1>Email</h1>
                                            <input
                                                type="text"
                                                name="email"
                                                placeholder="user@gmail.com"
                                                onChange={(e) => setForgetEmail(e.target.value)}
                                                className="input__field"
                                            />
                                        </div>
                                        <button
                                            onClick={() => { handleForget(); }}
                                            className="send__otp__button"
                                        >
                                            Send
                                        </button>
                                    </div>

                                    <div className="flex justify-center">
                                        <h3 onClick={() => setForget(false)} className="text-gray-400 cursor-pointer">Kembali?</h3>
                                    </div>
                                </div>
                            )
                        }

                        {
                            // login
                            !isForget && !verify && (
                                <>
                                    <div className="absolute top-5 left-5 text-2xl font-extrabold">
                                        <svg onClick={() => navigate("/")} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-8 cursor-pointer">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 15 3 9m0 0 6-6M3 9h12a6 6 0 0 1 0 12h-3" />
                                        </svg>
                                    </div>
                                    <div className="flex flex-col gap-5 w-full max-w-md lg:max-w-lg">
                                        <div className="flex flex-col mb-6 gap-2 items-center">
                                            <h1 className="font-bold text-3xl sm:text-5xl text-center ">Login Ke Akun Anda</h1>
                                            <h2 className="font-light text-gray-500 text-base text-center">Silahkan Masukkan Email Anda Untuk Login</h2>
                                        </div>

                                        <div className="flex flex-col gap-1">
                                            <h1>Email</h1>
                                            <input
                                                type="text"
                                                placeholder="user@gmail.com"
                                                name="email"
                                                onChange={(e) =>
                                                    setInput({ ...input, [e.target.name]: e.target.value })
                                                }
                                                value={input.email || ""}
                                                className="input__field"
                                            />
                                        </div>

                                        <div className="flex flex-col gap-2">
                                            <div className="flex justify-between">
                                                <h2>Password</h2>
                                                <h2 onClick={() => setForget(true)} className="text-gray-400 cursor-pointer">Forget Password?</h2>
                                            </div>
                                            <input
                                                type="password"
                                                placeholder="password"
                                                name="password"
                                                onChange={(e) =>
                                                    setInput({ ...input, [e.target.name]: e.target.value })
                                                }
                                                value={input.password || ""}
                                                className="input__field"
                                            />
                                        </div>

                                        <div className="flex flex-col items-center gap-2">
                                            <button onClick={handleLogin} disabled={loading} className="login__button">
                                                {loading ? "Logging In" : "Login"}
                                            </button>

                                            <p>
                                                Belum Punya Akun?{" "}
                                                <Link to="/signup" className="font-bold">
                                                    Daftar
                                                </Link>
                                            </p>
                                        </div>
                                    </div>
                                </>
                            )
                        }

                        {
                            // OTP
                            verify && (
                                <div className="flex flex-col gap-5 w-full max-w-md lg:max-w-xl">
                                    <div className="flex flex-col items-center gap-1">
                                        <h1 className="text-2xl sm:text-4xl font-bold text-center">Kode OTP Terkirim Kepada</h1>
                                        <h2 className="text-xl sm:text-3xl text-center break-all">{forgetEmail}</h2>
                                        <h2 className="text-center text-sm">Silahkan Cek Kode OTP Anda Pada Email</h2>
                                        <h2 className="text-center text-sm">Kode Akan Hangus Dalam 10 Menit</h2>
                                    </div>

                                    <div className="flex justify-between gap-2">
                                        <input
                                            type="text"
                                            name="otp"
                                            onChange={(e) => setOtp(e.target.value)}
                                            className="input__field flex-1"
                                            placeholder="######"
                                            maxLength={6}
                                        />
                                        <button onClick={() => handleVerify()} className="send__otp__button">Verifikasi</button>
                                    </div>

                                    <div className="flex gap-2 justify-center">
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 flex-shrink-0">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
                                        </svg>
                                        <h1>Harap Ganti Password Anda Secepatnya</h1>
                                    </div>

                                    <div className="flex justify-center">
                                        <button onClick={() => setVerify(false)} className="text-gray-400">Kembali?</button>
                                    </div>
                                </div>
                            )
                        }
                    </div>
                </div>

                <div className="side flex-1">
                    <div className="shade"></div>
                </div>
            </div>
        </>
    )
}

export default Login
