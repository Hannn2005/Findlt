import { useContext } from "react"
import { UserContext } from "../context/userContext"
import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import { useEffect } from "react"
import ConfirmModal from "./ConfirmModal.jsx"

//id -> _id
//item -> item_id
//claimerId -> claimer
// { item_id, createdAt, _id, claimer, image, description, status , removeClaim ,updateStatus}

function UserClaimData({ item_id, createdAt, _id, claimer, image, description, status, removeClaim, updateStatus }) {
    const { user } = useContext(UserContext)
    const [previewModal, setPreviewModal] = useState(false)
    const [approved, setApproved] = useState("")
    const [open,setOpen] = useState(false)

    const navigate = useNavigate()

    useEffect(() => {
        updateStatus()
    })


    async function handleDelete(_id) {
        try {
            const res = await axios.delete(`${import.meta.env.VITE_API_URL}/claim/${_id}`, { withCredentials: true })

            if (!res) { return console.log(res.data) }

            updateStatus()

        } catch (error) {
            console.log(error)
        }
    }

    return (
        <>

            {
                open && <ConfirmModal confirm={()=>handleDelete(_id)}  onClose={()=>setOpen(false)}/>
            }
            {
                user.user_id == claimer ? (
                    <div>
                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                            Pengajuan Klaim: <span className="text-gray-600">{item_id.name}</span>
                        </p>
                        <div className="flex justify-between items-center px-4 py-3.5 rounded-xl bg-gray-50 border border-gray-100 hover:bg-gray-100 transition-all duration-150">
                            <div>
                                <p className="text-sm font-bold text-gray-900 truncate max-w-[130px]">{item_id.name}</p>
                                <p className="text-xs font-medium text-gray-400 mt-0.5">{createdAt.split("T")[0]}</p>
                            </div>
                            <span className={`text-xs font-bold px-2.5 py-1 rounded-md border ${status === "approved" ? "bg-green-50 text-green-700 border-green-200" :
                                status === "rejected" ? "bg-red-50 text-red-600 border-red-200" :
                                    "bg-yellow-50 text-yellow-700 border-yellow-200"
                                }`}>{status}</span>
                            <div className="flex gap-2 items-center">
                                {status === "approved" && (
                                    <button
                                        onClick={() => navigate(`/message/${_id}`)}
                                        className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-gray-600 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-600 transition-all duration-150"
                                    >
                                        Chat
                                    </button>
                                )}
                                <button
                                    onClick={() => setOpen(true)}
                                    className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-red-200 bg-white text-red-500 hover:bg-red-50 transition-all duration-150"
                                >
                                    Hapus
                                </button>
                            </div>
                        </div>
                    </div>


                ) :
                    (<div>
                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                            Pengajuan Klaim Barang Temuan: <span className="text-gray-600">{item_id.name}</span>
                        </p>
                        <div className="flex justify-between items-center px-4 py-3.5 rounded-xl bg-gray-50 border border-gray-100 hover:bg-gray-100 transition-all duration-150">
                            <div>
                                <p className="text-sm font-bold text-gray-900 truncate max-w-[100px]">{item_id.name} </p>
                                <p className="text-xs font-medium text-gray-400 mt-0.5">{createdAt.split("T")[0]}</p>
                            </div>
                            <span className={`text-xs font-bold px-2.5 py-1 rounded-md border ${status === "approved" ? "bg-green-50 text-green-700 border-green-200" :
                                    status === "rejected" ? "bg-red-50 text-red-600 border-red-200" :
                                        "bg-yellow-50 text-yellow-700 border-yellow-200"
                                }`}>{status}</span>
                            <div className="flex gap-2 items-center">
                                {status === "approved" && (
                                    <button
                                        onClick={() => navigate(`/message/${_id}`)}
                                        className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-gray-600 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-600 transition-all duration-150"
                                    >
                                        Chat
                                    </button>
                                )}
                                <button
                                    onClick={() => setPreviewModal(true)}
                                    className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-gray-700 hover:bg-gray-100 transition-all duration-150"
                                >
                                    Tinjau
                                </button>
                                {previewModal && <ClaimPreviewModal updateStatus={() => updateStatus()} _id={_id} image={image} description={description} onClose={() => setPreviewModal(false)} />}
                                <button
                                    onClick={ () => setOpen(true)}
                                    className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-red-200 bg-white text-red-500 hover:bg-red-50 transition-all duration-150"
                                >
                                    Hapus
                                </button>
                            </div>
                        </div>
                    </div>
                    )
            }


        </>

    )

}


function ClaimPreviewModal({ onClose, image, description, _id, updateStatus }) {
    const navigate = useNavigate()
    const [loading, setLoading] = useState(null) // "approved" | "rejected" | null

    async function handleApproved(status) {
        try {
            setLoading(status)
            const res = await axios.put(`${import.meta.env.VITE_API_URL}/claim/${_id}`, { status }, { withCredentials: true })
            if (!res) console.log(res.data.message)
            updateStatus()
            onClose()
            navigate("/dashboard")
        } catch (error) {
            console.log(error)
            setLoading(null)
        }
    }

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={(e) => e.target === e.currentTarget && onClose()}>
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm flex flex-col overflow-hidden">

              
                <div className="relative">
                    <img src={image} alt="Bukti klaim" className="w-full aspect-square object-cover" />
                    <button
                        onClick={onClose}
                        className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/40 hover:bg-black/60 flex items-center justify-center transition-colors duration-150"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="size-4">
                            <path fillRule="evenodd" d="M5.47 5.47a.75.75 0 0 1 1.06 0L12 10.94l5.47-5.47a.75.75 0 1 1 1.06 1.06L13.06 12l5.47 5.47a.75.75 0 1 1-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 0 1-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
                        </svg>
                    </button>
                </div>

              
                <div className="flex flex-col gap-4 p-5">
                    <div className="flex flex-col gap-1">
                        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Deskripsi</span>
                        <p className="text-sm text-gray-700 leading-relaxed">{description} </p>
                    </div>

                    <div className="flex gap-2.5">
                        <button
                            onClick={() => handleApproved("rejected")}
                            disabled={!!loading}
                            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-sm font-semibold border border-red-200 text-red-500 bg-red-50 hover:bg-red-100 disabled:opacity-50 transition-colors duration-150"
                        >
                            {loading === "rejected" && (
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-4">
                                    <path fillRule="evenodd" d="M5.47 5.47a.75.75 0 0 1 1.06 0L12 10.94l5.47-5.47a.75.75 0 1 1 1.06 1.06L13.06 12l5.47 5.47a.75.75 0 1 1-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 0 1-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
                                </svg>
                            )}
                            Tolak
                        </button>

                        <button
                            onClick={() => handleApproved("approved")}
                            disabled={!!loading}
                            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-sm font-semibold bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-50 transition-colors duration-150"
                        >
                            {loading === "approved" && (
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-4">
                                    <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clipRule="evenodd" />
                                </svg>
                            )}
                            Approve
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default UserClaimData