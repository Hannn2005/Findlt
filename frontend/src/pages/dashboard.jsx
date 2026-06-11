import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import UpdateUserModal from "../components/UpdateUserModal.jsx";
import { UserContext } from "../context/userContext.jsx";
import { useContext } from "react";
import UserReportCard from "../components/userReportCard.jsx";
import UserClaimDataCard from "../components/UserClaimDataCard.jsx";
import ConfirmModal from "../components/ConfirmModal.jsx";

function Dashboard() {
    const [data, setData] = useState()
    const [loading, setLoading] = useState(false)
    const [update, setUpdate] = useState(false)
    const [userReport, setUserReport] = useState([])
    const [userClaimData, setUserClaimData] = useState([])
    const [open,setOpen] = useState(false)

    const { user, setUser } = useContext(UserContext);

    const navigate = useNavigate()

    useEffect(() => {
        getDashboardInfo()
        getUserReport()
        getUserClaimData()
    }, [])

    async function getDashboardInfo() {
        try {
            const res = await axios.get(`${import.meta.env.VITE_API_URL}/user/dashboard`, { withCredentials: true })
            if (!res) {
                console.log("error getting user dashboard redirecting to login page....")
            }
            setData(res.data)
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(true)
        }

    }

    async function getUserReport() {
        try {
            const res = await axios.get(`${import.meta.env.VITE_API_URL}/user/report`, { withCredentials: true })

            if (!res) { return console.log(res.data.message) }

            setUserReport(res.data)
        } catch (error) {
            console.log(error.response.data.message)
        }
    }


    async function getUserClaimData() {
        try {
            const res = await axios.get(`${import.meta.env.VITE_API_URL}/claim`, { withCredentials: true })

            if (!res) { return console.log("failed to fecth user claim data") }

            setUserClaimData(res.data)

        } catch (error) {
            console.log(error)
        }
    }

    async function handleLogout() {
        try {
            await axios.get(`${import.meta.env.VITE_API_URL}/auth/logout`, { withCredentials: true })
            setUser("")
            navigate("/login")
        } catch (error) {
            console.log(error)
        }
    }


    function removeClaim(id) {
        setUserClaimData(prev =>
            prev.filter(item => item._id !== id)
        )
    }





    return (
        <>
            {
                open && <ConfirmModal onClose={()=>setOpen(false)} confirm={()=>handleLogout()}/>
            }
            <div className="min-h-screen bg-[#f0f2f5]">
                <div className="max-w-5xl mx-auto px-5 py-8 flex flex-col gap-5">

                   
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm px-8 py-6 flex flex-col md:flex-row md:justify-between md:items-center gap-4">
                        <div>
                            <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1">Selamat Datang</p>
                            <h1 className="text-3xl font-extrabold text-gray-900 leading-tight">{data?.name}</h1>
                            <p className="text-sm font-medium text-gray-500 mt-1">{data?.email}</p>
                        </div>
                        <div className="flex gap-3">
                            <button
                                onClick={()=>setOpen(true)}
                                className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 hover:border-gray-300 transition-all duration-150"
                            >
                                Logout
                            </button>
                            <button
                                onClick={() => setUpdate(true)}
                                className="px-5 py-2.5 rounded-xl bg-gray-900 text-white text-sm font-semibold hover:bg-gray-700 transition-all duration-150"
                            >
                                Update Profil
                            </button>
                        </div>
                    </div>

                    
                    {update && (
                        <div className="min-h-screen bg-black/50 backdrop-blur-sm fixed inset-0 flex justify-center items-center z-50">
                            <div className="bg-white rounded-2xl p-10 relative shadow-xl">
                                <button onClick={() => setUpdate(false)} className="absolute top-3 right-3 text-gray-400 hover:text-gray-700 transition-colors">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
                                        <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm-1.72 6.97a.75.75 0 1 0-1.06 1.06L10.94 12l-1.72 1.72a.75.75 0 1 0 1.06 1.06L12 13.06l1.72 1.72a.75.75 0 1 0 1.06-1.06L13.06 12l1.72-1.72a.75.75 0 1 0-1.06-1.06L12 10.94l-1.72-1.72Z" clipRule="evenodd" />
                                    </svg>
                                </button>
                                <UpdateUserModal />
                            </div>
                        </div>
                    )}

                   
                    <div className="grid lg:grid-cols-2 gap-5">

                       
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                            <h2 className="text-base font-bold text-gray-900 mb-4 flex items-center gap-2">
                                Laporan Anda
                            </h2>
                            {userReport.length === 0 ? (
                                <div className="flex flex-col items-center justify-center py-10 text-gray-400">
                                    <p className="text-sm font-medium">Anda Belum Memiliki Laporan</p>
                                </div>
                            ) : (
                                <div className="flex flex-col gap-3">
                                    {userReport.map((e) => <UserReportCard key={e._id} {...e} />)}
                                </div>
                            )}
                        </div>

                       
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                            <h2 className="text-base font-bold text-gray-900 mb-4 flex items-center gap-2">
                                Pengajuan Klaim
                            </h2>
                            {userClaimData.length === 0 ? (
                                <div className="flex flex-col items-center justify-center py-10 text-gray-400">
                                    <p className="text-sm font-medium">Belum Ada Pengajuan Klaim</p>
                                </div>
                            ) : (
                                <div className="flex flex-col gap-3">
                                    {userClaimData.map((e) => (
                                        <UserClaimDataCard updateStatus={() => getUserClaimData()} key={e._id} {...e} />
                                    ))}
                                </div>
                            )}
                        </div>

                    </div>
                </div>
            </div>
        </>
    );
}

export default Dashboard