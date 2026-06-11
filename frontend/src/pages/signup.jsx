import axios from "axios"
import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import "../styles/signup.css"
import toast from "react-hot-toast"

function SignUp() {
    const [data, setData] = useState({})
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    async function handleSignUp() {
        try {
            setLoading(true)

            if (data.email.includes("@") == false) {
                return toast.error("Email Tidak Valid")
            }
            if (data.password != data.confirm_password) {
                return toast.error("Konfirmasi Password Tidak Cocok")
            }

            const payload = {
                email: data.email,
                name: data.name,
                password: data.password
            }

            const res = await axios.post(`${import.meta.env.VITE_API_URL}/auth/signup`, payload, { withCredentials: true })

            toast.success("Akun Berhasil Dibuat")

            navigate("/login")

        } catch (error) {
            console.log(error.response.data.message)
            toast.error("Akun Sudah Terdaftar")
        } finally {
            setData({})
            setLoading(false)
        }
    }

    function handleInput(e) {
        const { name, value } = e.target
        setData({ ...data, [name]: value })
    }



    return (
        <>
            <div className="min-h-screen flex">
                <div className="absolute top-5 left-5 text-2xl font-extrabold">
                    <svg onClick={()=>navigate("/")} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-8">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 15 3 9m0 0 6-6M3 9h12a6 6 0 0 1 0 12h-3" />
                    </svg>
                </div>
                <div className="flex-1 flex justify-center items-center flex-col gap-4">
                    <div className="flex flex-col gap-2 items-center">
                        <h1 className="font-bold text-5xl">Sign Up</h1>
                        <h2 className="font-normal text-2xl">Selamat Datang di Findlt</h2>
                        <h2>Sudah Punya <Link className="font-bold" to="/login">Akun?</Link></h2>
                    </div>
                    <div className="flex flex-col gap-2">
                        <h1>Email</h1>
                        <input type="email" name="email" placeholder="user@gmail.com" onChange={(e) => handleInput(e)} value={data.email || ""} className="input__field__signup" />
                    </div>
                    <div className="flex flex-col gap-2">
                        <h1>Username</h1>
                        <input type="text" name="name" placeholder="username" onChange={(e) => handleInput(e)} value={data.name || ""} className="input__field__signup" />
                    </div>
                    <div className="flex flex-col gap-2">
                        <h1>Password</h1>
                        <input type="password" name="password" placeholder="Password" onChange={(e) => handleInput(e)} value={data.password || ""} className="input__field__signup" />
                    </div>
                    <div className="flex flex-col gap-2 mb-5">
                        <h1>Konfirmasi Password</h1>
                        <input type="password" name="confirm_password" placeholder="Konfirmasi Password" onChange={(e) => handleInput(e)} value={data.confirm_password || ""} className="input__field__signup" />
                    </div>

                    <div>
                        <button onClick={() => handleSignUp()} disabled={loading} className="signup__button">{loading ? "Signing In" : "Sign Up"}</button>
                    </div>
                </div>

                <div className="flex-1 aside">

                </div>
            </div>

        </>

    )
}


export default SignUp