import axios from "axios"
import { useEffect, useState, useContext } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { UserContext } from "../context/userContext"
import RequestClaimModal from "../components/RequestClaimModal.jsx"

function ItemDetail({ _id }) {
    const { id } = useParams()
    const { user } = useContext(UserContext)
    const [data, setData] = useState({})
    const [openClaimModal, setOpenClaimModal] = useState(false)
    const [isClaimed, setIsClaimed] = useState([])
    const navigate = useNavigate()

    async function fetchItemData() {
        try {
            const res = await axios.get(`${import.meta.env.VITE_API_URL}/item/${id}`)
            if (!res) return
            setData(res.data)
        } catch (error) {
            console.log(error.response.data.message)
        }
    }

    useEffect(() => {
        fetchItemData()
        getClaimData()
    }, [])

    async function getClaimData() {
        try {
            const res = await axios.get(`${import.meta.env.VITE_API_URL}/claim`, { withCredentials: true })
            if (!res) return
            setIsClaimed(res.data.map((e) => e.claimer))
        } catch (error) {
            console.log(error)
        }
    }

    function checkClaimAttempt() {
        return isClaimed.some((e) => e == user.user_id)
    }

    if (!user) {
        navigate("/login")
        return null
    }

    return (
        <>
            <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center py-10 px-4">
                <div className="bg-white rounded-2xl border border-gray-200 w-full max-w-md overflow-hidden">

                    {/* Image */}
                    <div className="relative">
                        <img src={data.image} alt="" className="w-full h-64 object-cover" />
                        <span className="absolute bottom-3 right-3 bg-black/70 text-white text-xs font-medium px-3 py-1 rounded-full">
                            {data.createdAt?.split("T")[0]}
                        </span>
                    </div>

                    {/* Content */}
                    <div className="p-6 flex flex-col gap-5">

                        <div className="flex flex-col gap-4">
                            <div>
                                <p className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-1">Nama Barang</p>
                                <p className="text-base text-gray-900">{data.name} </p>
                            </div>
                            <div>
                                <p className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-1">Lokasi</p>
                                <p className="text-base text-gray-900">{data.location} </p>
                            </div>
                            <div>
                                <p className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-1">Deskripsi</p>
                                <p className="text-base text-gray-900">{data.description}</p>
                            </div>
                        </div>

                        <div className="border-t border-gray-100 pt-5 flex flex-col gap-3">

                            {data.sender == user.user_id ? (
                                <div className="flex gap-2">
                                    <button
                                        className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50"
                                        onClick={() => navigate("/dashboard")}
                                    >
                                        Edit Laporan
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                                        </svg>
                                    </button>
                                    {(data.status == "lost" || data.status == "found") && (
                                        <button
                                            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-blue-50 text-sm font-medium text-blue-700 hover:bg-blue-100"
                                            onClick={() => navigate(`/message/${id}`)}
                                        >
                                            Lihat Bulletin
                                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 0 1 .865-.501 48.172 48.172 0 0 0 3.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
                                            </svg>
                                        </button>
                                    )}
                                </div>

                            ) : data.status == "found" ? (
                                <div className="flex flex-col gap-3">
                                    <button
                                        className="w-full py-2.5 rounded-xl bg-blue-50 text-sm font-medium text-blue-700 hover:bg-blue-100 disabled:opacity-50 disabled:cursor-not-allowed"
                                        onClick={() => setOpenClaimModal(true)}
                                        disabled={checkClaimAttempt()}
                                    >
                                        {checkClaimAttempt() ? "Anda Sudah Mengajukan Klaim" : "Ajukan Klaim"}
                                    </button>
                                    <div className="flex gap-2 items-center text-xs text-gray-400">
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4 shrink-0">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
                                        </svg>
                                        Segala Bukti Kecurangan Dapat Berakibat Pidana
                                    </div>
                                </div>

                            ) : (
                                <div className="flex flex-col gap-3">
                                    <button
                                        className="w-full py-2.5 rounded-xl bg-blue-50 text-sm font-medium text-blue-700 hover:bg-blue-100"
                                        onClick={() => navigate(`/message/${id}`)}
                                    >
                                        Post Bulletin
                                    </button>
                                    <div className="flex gap-2 items-center justify-center text-xs text-gray-400 cursor-pointer" onClick={() => navigate("/report")}>
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4 shrink-0">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
                                        </svg>
                                        Jika Anda Menemukan, Harap Membuat Laporan
                                    </div>
                                </div>
                            )}

                        </div>
                    </div>
                </div>
            </div>

            {openClaimModal && (
                <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
                    <RequestClaimModal onClose={() => setOpenClaimModal(false)} itemId={id} />
                </div>
            )}
        </>
    )
}

export default ItemDetail