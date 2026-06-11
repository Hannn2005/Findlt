import axios from "axios"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../context/userContext.jsx"
import { useEffect, useState } from "react"
import ConfirmModal from "../components/ConfirmModal.jsx"
import toast from "react-hot-toast"

function Admin() {
    const navigate = useNavigate()

    const { setUser, user } = useAuth()

    const [userData, setUserData] = useState([])
    const [contactMessage, setContactMessage] = useState([])
    const [open, setOpen] = useState(false)


    async function getAllUser() {
        try {
            const res = await axios.get(`${import.meta.env.VITE_API_URL}/admin/user`, { withCredentials: true })

            if (!res) { console.log("error fetching user data") }

            const data = res.data.filter(u => u._id != user.user_id)

            setUserData(data)
        } catch (error) {
            console.log(error)
        }
    }

    async function deleteUser(_id) {
        try {
            const res = await axios.post(`${import.meta.env.VITE_API_URL}/admin/user`, {
                id: _id
            }, { withCredentials: true })

            if (!res) { console.log("user failed to delete") }

            setUserData(prev => prev.filter(e => e._id != _id))

            toast.success("User Berhasil Dihapus")
        } catch (error) {
            console.log(error)
            toast.error("User Gagal Dihapus")
        } finally {
            setOpen(false)
        }
    }




    async function getAllContact() {
        try {
            const res = await axios.get(`${import.meta.env.VITE_API_URL}/admin/contact`, { withCredentials: true })

            if (!res) { console.log("error fetching user data") }

            setContactMessage(res.data)
        } catch (error) {
            console.log(error)
        }
    }


    async function deleteContact(_id) {
        try {
            const res = await axios.post(`${import.meta.env.VITE_API_URL}/admin/contact`, {
                id: _id
            }, { withCredentials: true })

            if (!res) { console.log("contact message failed to delete") }

            setContactMessage(prev => prev.filter(e => e._id != _id))

            toast.success("Pesan Berhasil Dihapus")
        } catch (error) {
            console.log(error)
            toast.error("Pesan Gagal Dihapus")
        } finally {
            setOpen(false)
        }
    }



    async function handleLogout() {
        try {
            const res = await axios.get(`${import.meta.env.VITE_API_URL}/auth/logout`, { withCredentials: true })

            if (!res) { return console.log("logout failed") }

            setUser("")
            navigate("/")
        } catch (error) {
            console.log(error)
        }
    }


    useEffect(() => {
        getAllUser()
        getAllContact()
    }, [])


    return (

        <>

            <div className="min-h-screen bg-gray-100 p-5">


                <div className="flex justify-end items-center mb-8">
                    <button
                        className="bg-red-500 hover:bg-red-600 transition-all text-white py-2 rounded-xl font-semibold px-5"
                        onClick={() => handleLogout()}
                    >
                        Logout
                    </button>
                </div>


                <div className="mb-12">

                    <div className="flex items-center justify-between mb-5">
                        <h1 className="text-2xl font-bold">
                            Users
                        </h1>

                        <div className="bg-black text-white px-4 py-2 rounded-xl">
                            {userData.length} Users
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">

                        {
                            userData.map((u) => (
                                <div
                                    key={u._id}
                                    className="bg-white rounded-2xl p-5 shadow-md flex flex-col gap-5"
                                >

                                    <div className="flex items-center gap-3">

                                        <div className="w-14 h-14 rounded-full bg-black text-white flex items-center justify-center font-bold text-xl uppercase">
                                            {u.name?.charAt(0)}
                                        </div>

                                        <div>
                                            <h1 className="font-bold text-lg">
                                                {u.name}
                                            </h1>

                                            <p className="text-gray-500 text-sm">
                                                {u.email}
                                            </p>
                                        </div>

                                    </div>

                                    <div className="bg-gray-100 p-3 rounded-xl break-all">
                                        <p className="text-xs text-gray-500">
                                            USER ID
                                        </p>

                                        <p className="font-medium">
                                            {u._id}
                                        </p>
                                    </div>

                                    <button
                                        onClick={() => setOpen(true)}
                                        className="bg-red-500 hover:bg-red-600 transition-all text-white py-2 rounded-xl font-semibold"
                                    >
                                        Delete User
                                    </button>

                                    {
                                        open && <ConfirmModal onClose={() => setOpen(false)} confirm={() => deleteUser(u._id)} />
                                    }

                                </div>
                            ))
                        }

                    </div>
                </div>


                <div>

                    <div className="flex items-center justify-between mb-5">
                        <h1 className="text-2xl font-bold">
                            Contact Messages
                        </h1>

                        <div className="bg-black text-white px-4 py-2 rounded-xl">
                            {contactMessage.length} Messages
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-5">

                        {
                            contactMessage.map((c) => (
                                <div
                                    key={c._id}
                                    className="bg-white rounded-2xl shadow-md p-5 flex flex-col gap-4"
                                >

                                    <div className="flex flex-col gap-1">

                                        <h1 className="font-bold text-lg">
                                            {c.subject}
                                        </h1>

                                        <p className="text-sm text-gray-500">
                                            From: {c.sender}
                                        </p>

                                    </div>

                                    <div className="bg-gray-100 rounded-xl p-4 min-h-[120px]">
                                        <p className="text-gray-700 whitespace-pre-wrap">
                                            {c.body}
                                        </p>
                                    </div>

                                    <div className="flex justify-end">

                                        <button
                                            onClick={() => setOpen(true)}
                                            className="bg-red-500 hover:bg-red-600 transition-all text-white px-4 py-2 rounded-xl font-semibold"
                                        >
                                            Delete Message
                                        </button>

                                        {
                                            open && <ConfirmModal onClose={() => setOpen(false)} confirm={() => deleteContact(c._id)} />
                                        }

                                    </div>

                                </div>
                            ))
                        }

                    </div>
                </div>

            </div>
        </>
    )

}

export default Admin