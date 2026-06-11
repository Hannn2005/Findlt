import axios from "axios"
import { useState } from "react"
import toast from "react-hot-toast"
import { useNavigate } from "react-router-dom"

function RequestClaimModal({ onClose, itemId }) {
    const [data, setData] = useState({})
    const [loading,setLoading] = useState(false)
    const navigate = useNavigate()

    async function handleClaim() {
        try {
            setLoading(true)
            const formData = new FormData()
            formData.append("description", data.description)
            formData.append("image", data.image)

            const res = await axios.post(`${import.meta.env.VITE_API_URL}/claim/${itemId}`, formData, { withCredentials: true }, {
                headers: { "Content-Type": "multipart/form-data" }
            })

            if (!res) return
            toast.success("Pengajuan Berhasil Dikirim")
            navigate("/dashboard")
        } catch (error) {
            console.log(error.response.data.message)
            toast.error("Pengajuan Gagal Dikirim")
        } finally {
            onClose()

        }
    }

    return (
        <div className="bg-white rounded-2xl border border-gray-200 w-full max-w-md p-6 flex flex-col gap-5 relative">
           
            <div className="flex flex-col items-center">
                <p className="text-base font-medium text-gray-900">Ajukan Klaim</p>
                <p className="text-sm text-gray-400 mt-1">Lengkapi data berikut untuk mengajukan klaim barang</p>
            </div>

            
            <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-gray-400 uppercase tracking-wide">Deskripsi</label>
                <textarea
                    name="description"
                    rows={3}
                    placeholder="Deskripsikan barang Anda..."
                    onChange={(e) => setData({ ...data, [e.target.name]: e.target.value })}
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 placeholder-gray-300 resize-none focus:outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-50"
                />
            </div>

            
            <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-gray-400 uppercase tracking-wide">Bukti Kepemilikan</label>
                <input
                    type="file"
                    name="image"
                    accept="image/*"
                    onChange={(e) => setData({ ...data, [e.target.name]: e.target.files[0] })}
                    className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-500 file:mr-3 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer"
                />
            </div>

            
            <div className="flex gap-2 justify-center text-xs text-gray-400">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4 shrink-0">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
                </svg>
                Segala bukti kecurangan dapat berakibat pidana
            </div>

           
            <div className="flex gap-2 pt-1">
                <button
                    onClick={onClose}
                    className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 cursor-pointer"
                >
                    Batal
                </button>
                <button
                    onClick={()=>handleClaim()}
                    className="flex-1 py-2.5 rounded-xl bg-blue-50 text-sm font-medium text-blue-700 hover:bg-blue-100 cursor-pointer"
                    disabled={loading}
                >
                    {loading ? "Mengirim" : "Ajukan"}
                </button>
            </div>
        </div>
    )
}

export default RequestClaimModal