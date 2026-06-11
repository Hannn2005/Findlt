import axios from "axios"
import { useState, useContext } from "react"
import { useNavigate } from "react-router-dom"
import { UserContext } from "../context/userContext"
import toast from "react-hot-toast"

function UpdateUserModals() {
    const [name, setName] = useState()
    const [password, setPassword] = useState("")
    const navigate = useNavigate()
    const { setUser } = useContext(UserContext)

    async function updateUserName() {
        try {

            if (name.length <= 0) { return toast.error("Username Invalid") }

            const res = axios.put(`${import.meta.env.VITE_API_URL}/user/update/username`, {name:name}, { withCredentials: true })

            if(!res){return toast.error("Username Gagal Diganti")}

            setName({})

            navigate("/")
            
            toast.success("Username Diganti")
        } catch (error) {
            toast.error("Username Gagal Diganti")
            console.log(error)
            
        }
    }

    async function updateUserPassword() {
        try {
    
            if(password.length < 0 || password.length < 6){
                return toast.error("Password Minimum 7 Karakter")
            }

            const res = await axios.put(`${import.meta.env.VITE_API_URL}/user/update/password`, {password:password}, { withCredentials: true })

            if (!res) { return toast.error("Password Gagal Diganti") }

            toast.success("Password Updated")

            setUser("")

            await axios.get(`${import.meta.env.VITE_API_URL}/auth/logout`, { withCredentials: true })

            navigate("/login")

            console.log(res.status)
        } catch (error) {
            console.log(error)
        } finally {
            setPassword({})
        }
    }


    return (
        <>
            <div className="flex flex-col gap-5">

                <div className="flex flex-col gap-2">
                    <div className="flex gap-2">
                        <h1 className="font-bold">Update Username</h1>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
                            <path fillRule="evenodd" d="M18.685 19.097A9.723 9.723 0 0 0 21.75 12c0-5.385-4.365-9.75-9.75-9.75S2.25 6.615 2.25 12a9.723 9.723 0 0 0 3.065 7.097A9.716 9.716 0 0 0 12 21.75a9.716 9.716 0 0 0 6.685-2.653Zm-12.54-1.285A7.486 7.486 0 0 1 12 15a7.486 7.486 0 0 1 5.855 2.812A8.224 8.224 0 0 1 12 20.25a8.224 8.224 0 0 1-5.855-2.438ZM15.75 9a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" clipRule="evenodd" />
                        </svg>
                    </div>

                    <div className="flex gap-2">
                        <input className="input__primary__white w-full" type="text" placeholder="Username" onChange={(e) => setName(e.target.value)} />
                        <button onClick={() => updateUserName()} className="button__primary__light">Set</button>

                    </div>
                </div>

                <div className="flex flex-col gap-2">
                    <div className="flex gap-2">
                        <h1 className="font-bold ">Update Password</h1>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
                            <path fillRule="evenodd" d="M12 1.5a5.25 5.25 0 0 0-5.25 5.25v3a3 3 0 0 0-3 3v6.75a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3v-6.75a3 3 0 0 0-3-3v-3c0-2.9-2.35-5.25-5.25-5.25Zm3.75 8.25v-3a3.75 3.75 0 1 0-7.5 0v3h7.5Z" clipRule="evenodd" />
                        </svg>

                    </div>

                    <div className="flex flex-col gap-5">
                        <div className="flex gap-2">
                            <input className="input__primary__white w-full" type="password" placeholder="Password" name="password" onChange={(e) => setPassword(e.target.value)} />
                            <button className="button__primary__light" onClick={() => updateUserPassword()}>Set</button>
                        </div>

                        <div className="flex gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
                                <path fillRule="evenodd" d="M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003ZM12 8.25a.75.75 0 0 1 .75.75v3.75a.75.75 0 0 1-1.5 0V9a.75.75 0 0 1 .75-.75Zm0 8.25a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z" clipRule="evenodd" />
                            </svg>

                            <h1>Anda Akan Logout Jika Mengganti Password</h1>
                        </div>

                    </div>
                </div>

            </div>


        </>

    )


}

export default UpdateUserModals