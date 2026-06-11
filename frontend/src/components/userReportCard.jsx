import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import ConfirmModal from "./ConfirmModal.jsx"
import toast from "react-hot-toast"

//id -> _id

function UserReportCard({ name, createdAt, _id }) {
    const [updateModal, setUpdateModal] = useState(false)
    const [deleteModal, setDeleteModal] = useState(false)
    const [open, setOpen] = useState(false)
    const navigate = useNavigate()


    async function handleDeleteReport(_id) {
        try {
            const res = await axios.delete(`${import.meta.env.VITE_API_URL}/item/${_id}`, { withCredentials: true })
            if (!res) { return console.log(res.data.message) }

            toast.success("Laporan Berhasil Dihapus")
            navigate("/item")
        } catch (error) {
            console.log(error.response.data.message)
            toast.error("Laporan Gagal Dihapus")
        }
    }

    return (
        <>
            {
                open && <ConfirmModal onClose={() => setOpen(false)} confirm={() => handleDeleteReport(_id)} />
            }

            <div className="flex justify-between items-center px-4 py-3.5 rounded-xl bg-gray-50 border border-gray-100 hover:bg-gray-100 hover:border-gray-200 transition-all duration-150">
                <div>
                    <p className="text-sm font-bold text-gray-900 truncate max-w-[160px]">{name}</p>
                    <p className="text-xs font-medium text-gray-400 mt-0.5">{createdAt.split("T")[0]}</p>
                </div>
                <div className="flex gap-2 items-center">
                    <button
                        onClick={() => setUpdateModal(true)}
                        className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-500 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-500 transition-all duration-150"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-3.5">
                            <path d="M21.731 2.269a2.625 2.625 0 0 0-3.712 0l-1.157 1.157 3.712 3.712 1.157-1.157a2.625 2.625 0 0 0 0-3.712ZM19.513 8.199l-3.712-3.712-8.4 8.4a5.25 5.25 0 0 0-1.32 2.214l-.8 2.685a.75.75 0 0 0 .933.933l2.685-.8a5.25 5.25 0 0 0 2.214-1.32l8.4-8.4Z" />
                            <path d="M5.25 5.25a3 3 0 0 0-3 3v10.5a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3V13.5a.75.75 0 0 0-1.5 0v5.25a1.5 1.5 0 0 1-1.5 1.5H5.25a1.5 1.5 0 0 1-1.5-1.5V8.25a1.5 1.5 0 0 1 1.5-1.5h5.25a.75.75 0 0 0 0-1.5H5.25Z" />
                        </svg>
                    </button>
                    <button
                        onClick={() => setOpen(true)}
                        className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-500 hover:bg-red-50 hover:border-red-200 hover:text-red-500 transition-all duration-150"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-3.5">
                            <path fillRule="evenodd" d="M16.5 4.478v.227a48.816 48.816 0 0 1 3.878.512.75.75 0 1 1-.256 1.478l-.209-.035-1.005 13.07a3 3 0 0 1-2.991 2.77H8.084a3 3 0 0 1-2.991-2.77L4.087 6.66l-.209.035a.75.75 0 0 1-.256-1.478A48.567 48.567 0 0 1 7.5 4.705v-.227c0-1.564 1.213-2.9 2.816-2.951a52.662 52.662 0 0 1 3.369 0c1.603.051 2.815 1.387 2.815 2.951Zm-6.136-1.452a51.196 51.196 0 0 1 3.273 0C14.39 3.05 15 3.684 15 4.478v.113a49.488 49.488 0 0 0-6 0v-.113c0-.794.609-1.428 1.364-1.452Zm-.355 5.945a.75.75 0 1 0-1.5.058l.347 9a.75.75 0 1 0 1.499-.058l-.346-9Zm5.48.058a.75.75 0 1 0-1.498-.058l-.347 9a.75.75 0 0 0 1.5.058l.345-9Z" clipRule="evenodd" />
                        </svg>
                    </button>
                    <button
                        onClick={() => navigate(`/message/${_id}`)}
                        className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-500 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-500 transition-all duration-150"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-3.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z" />
                        </svg>
                    </button>
                    {updateModal && <UpdateReportModal _id={_id} onClose={() => setUpdateModal(false)} />}

                </div>
            </div>
        </>
    );
}

export default UserReportCard



function UpdateReportModal({ _id, onClose }) {
    const [data, setData] = useState({ status: "lost" })
    const [loading, setLoading] = useState(false)
    const [selectedFile, setSelectedFile] = useState(null)
    const navigate = useNavigate()

    function handleChange(e) {
        const { name, value, files } = e.target
        if (files) {
            setSelectedFile(files[0])
            setData({ ...data, [name]: files[0] })
        } else {
            setData({ ...data, [name]: value })
        }
    }

    async function handleSend() {
        try {
            setLoading(true)
            const formData = new FormData()
            formData.append("image", data.image)
            formData.append("name", data.name)
            formData.append("description", data.description)
            formData.append("location", data.location)
            formData.append("status", data.status)

            const res = await axios.put(`${import.meta.env.VITE_API_URL}/item/${_id}`, formData, { withCredentials: true }, {
                headers: { "Content-Type": "multipart/form-data" }
            })

            if (!res) return console.log("error uploading image")
            
            toast.success("Laporan Berhasil Di Update")

            navigate("/item")
        } catch (error) {
            console.log(error)
            toast.error("Laporan Gagal Di Update")
        } finally {
            setData({})
            setLoading(false)
        }
    }

    return (
        <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={(e) => e.target === e.currentTarget && onClose()}
        >
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md flex flex-col overflow-hidden relative">

                <button onClick={() => onClose()} className="w-8 h-8 absolute top-2 right-1 ">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-5">
                        <path fillRule="evenodd" d="M5.47 5.47a.75.75 0 0 1 1.06 0L12 10.94l5.47-5.47a.75.75 0 1 1 1.06 1.06L13.06 12l5.47 5.47a.75.75 0 1 1-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 0 1-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
                    </svg>
                </button>

                <div className="flex items-center justify-center px-5 py-4 border-b border-gray-100">
                    <div>
                        <h2 className="font-bold text-gray-900 text-2xl">Update Laporan</h2>
                        <p className="text-xs text-gray-400 mt-0.5 ">Perbarui informasi barang Anda</p>
                    </div>
                </div>

                {/* Body */}
                <div className="flex flex-col gap-4 p-5 overflow-y-auto max-h-[70vh]">


                    <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-gray-600">Nama Barang</label>
                        <input type="text" name="name" className="input__primary__white placeholder:italic placeholder:text-gray-300 text-sm" placeholder="Nama barang" onChange={handleChange} value={data.name || ""} />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-gray-600">Lokasi</label>
                        <input type="text" name="location" className="input__primary__white placeholder:italic placeholder:text-gray-300 text-sm" placeholder="Lokasi" onChange={handleChange} value={data.location || ""} />
                    </div>

                    {/* Status */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-gray-600">Status</label>
                        <select name="status" onChange={handleChange} defaultValue="lost" className="input__primary__white text-sm">
                            <option value="lost">Hilang</option>
                            <option value="found">Ditemukan</option>
                        </select>
                    </div>

                    {/* Upload Foto */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-gray-600">Foto Barang</label>
                        <label className="flex flex-col items-center justify-center gap-2 py-5 border-2 border-dashed border-gray-200 rounded-xl bg-gray-50 hover:border-gray-300 hover:bg-gray-100 cursor-pointer transition-all duration-150">
                            <input type="file" accept="image/*" name="image" onChange={handleChange} className="hidden" />
                            {selectedFile ? (
                                <>
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-7 text-green-400">
                                        <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clipRule="evenodd" />
                                    </svg>
                                    <span className="text-sm font-medium text-green-700 truncate max-w-[180px]">{selectedFile.name}</span>
                                    <span className="text-xs text-gray-400">{(selectedFile.size / (1024 * 1024)).toFixed(1)} MB · Klik untuk ganti</span>
                                </>
                            ) : (
                                <>
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-7 text-gray-300">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
                                    </svg>
                                    <span className="text-sm font-medium text-gray-500">Klik atau seret foto ke sini</span>
                                    <span className="text-xs text-gray-400">PNG, JPG, WEBP hingga 5MB</span>
                                </>
                            )}
                        </label>
                    </div>

                    {/* Deskripsi */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-gray-600">Deskripsi</label>
                        <textarea name="description" onChange={handleChange} value={data.description || ""} rows={4} placeholder="Deskripsikan barang Anda..." className="input__primary__white placeholder:italic placeholder:text-gray-300 text-sm resize-none" />
                    </div>
                </div>

                {/* Footer */}
                <div className="flex gap-2.5 px-5 py-4 border-t border-gray-100">
                    <button onClick={onClose} className="flex-1 py-2.5 rounded-xl text-sm font-semibold border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors duration-150">
                        Batal
                    </button>
                    <button onClick={handleSend} disabled={loading} className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-60 transition-colors duration-150">
                        {loading ? "Menyimpan..." : "Simpan Perubahan"}
                    </button>
                </div>
            </div>
        </div>
    )
}
