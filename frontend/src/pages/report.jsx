import axios from "axios"
import { useState } from "react"
import toast from "react-hot-toast"

function Report() {
    const [data, setData] = useState({ status: "lost" })
    const [loading, setLoading] = useState(false)
    const [selectedFile, setSelectedFile] = useState(null)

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

            const res = await axios.post(`${import.meta.env.VITE_API_URL}/item/report`, formData, { withCredentials: true }, {
                headers: {
                    "Content-Type": "multipart/form-data"
                }
            })

            if (!res) {
                return console.log("error uploading image")
            }

            toast.success("Laporan Berhasil Terkirim")
           
        } catch (error) {
            console.log(error)
            toast.error("Laporan Gagal Terkirim")
        } finally {
            setData({})
            setLoading(false)
        }
    }


    console.log(data)

    return (
        <>
            <div className="min-h-screen bg-[#f0f2f5] flex items-start justify-center px-4 py-10">
                <div className="w-full max-w-[560px]">

                    {/* PAGE HEADER */}

                    <div className="flex flex-col items-center">
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Formulir Laporan</p>
                        <h1 className="text-2xl font-extrabold text-gray-900 mb-1 justify-self-center">Laporkan Barang Anda</h1>
                        <p className="text-sm font-medium text-gray-500 mb-7">Isi informasi barang hilang atau temuan kamu di bawah ini</p>
                    </div>

                    {/* FORM CARD */}
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm px-7 py-6 flex flex-col gap-4">

                        {/* NAMA BARANG */}
                        <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-bold text-gray-700 flex items-center gap-1.5">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-3.5 text-gray-400">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 0 0 .75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 0 0-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0 1 12 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 0 1-.673-.38m0 0A2.18 2.18 0 0 1 3 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 0 1 3.413-.387m7.5 0V5.25A2.25 2.25 0 0 0 13.5 3h-3a2.25 2.25 0 0 0-2.25 2.25v.894m7.5 0a48.667 48.667 0 0 0-7.5 0M12 12.75h.008v.008H12v-.008Z" />
                                </svg>
                                Nama Barang
                            </label>
                            <div className="relative flex items-center">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4 text-gray-400 absolute left-3 pointer-events-none">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 0 0 .75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 0 0-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0 1 12 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 0 1-.673-.38m0 0A2.18 2.18 0 0 1 3 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 0 1 3.413-.387m7.5 0V5.25A2.25 2.25 0 0 0 13.5 3h-3a2.25 2.25 0 0 0-2.25 2.25v.894m7.5 0a48.667 48.667 0 0 0-7.5 0M12 12.75h.008v.008H12v-.008Z" />
                                </svg>
                                <input
                                    type="text" name="name" placeholder="cth. Dompet kulit coklat, Kunci motor..."
                                    onChange={handleChange} value={data.name || ""}
                                    className="w-full pl-10 pr-4 py-2.5 border-[1.5px] border-gray-200 rounded-xl text-sm font-medium text-gray-900 bg-gray-50 placeholder:text-gray-400 placeholder:font-normal focus:outline-none focus:border-gray-900 focus:bg-white focus:ring-2 focus:ring-gray-900/5 transition-all duration-150"
                                />
                            </div>
                        </div>

                        {/* LOKASI */}
                        <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-bold text-gray-700 flex items-center gap-1.5">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-3.5 text-gray-400">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                                </svg>
                                Lokasi
                            </label>
                            <div className="relative flex items-center">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4 text-gray-400 absolute left-3 pointer-events-none">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                                </svg>
                                <input
                                    type="text" name="location" placeholder="cth. Kantin Gedung A, Parkiran Utama..."
                                    onChange={handleChange} value={data.location || ""}
                                    className="w-full pl-10 pr-4 py-2.5 border-[1.5px] border-gray-200 rounded-xl text-sm font-medium text-gray-900 bg-gray-50 placeholder:text-gray-400 placeholder:font-normal focus:outline-none focus:border-gray-900 focus:bg-white focus:ring-2 focus:ring-gray-900/5 transition-all duration-150"
                                />
                            </div>
                        </div>

                        {/* STATUS */}
                        <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-bold text-gray-700 flex items-center gap-1.5">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-3.5 text-gray-400">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25ZM6.75 12h.008v.008H6.75V12Zm0 3h.008v.008H6.75V15Zm0 3h.008v.008H6.75V18Z" />
                                </svg>
                                Status Barang
                            </label>
                            <div className="grid grid-cols-2 gap-3">
                                {[
                                    { value: "lost", label: "Hilang", sub: "Saya kehilangan", dot: "bg-red-500" },
                                    { value: "found", label: "Ditemukan", sub: "Saya menemukan", dot: "bg-green-500" },
                                ].map((opt) => (
                                    <label
                                        key={opt.value}
                                        className={`flex items-center gap-3 px-4 py-3 border-[1.5px] rounded-xl cursor-pointer transition-all duration-150 ${data.status === opt.value
                                            ? "border-gray-900 bg-white ring-2 ring-gray-900/5"
                                            : "border-gray-200 bg-gray-50 hover:border-gray-300 hover:bg-gray-100"
                                            }`}
                                    >
                                        <input type="radio" name="status" value={opt.value} onChange={handleChange} defaultChecked={opt.value === "lost"} className="hidden" />
                                        <span className={`w-2 h-2 rounded-full flex-shrink-0 ${opt.dot}`}></span>
                                        <div>
                                            <p className="text-sm font-bold text-gray-800">{opt.label}</p>
                                            <p className="text-xs text-gray-400 font-medium">{opt.sub}</p>
                                        </div>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* FOTO */}
                        <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-bold text-gray-700 flex items-center gap-1.5">
                                {/* icon */}
                                Foto Barang
                            </label>
                            <label className="flex flex-col items-center justify-center gap-2 py-5 border-2 border-dashed border-gray-200 rounded-xl bg-gray-50 hover:border-gray-300 hover:bg-gray-100 cursor-pointer transition-all duration-150">
                                <input type="file" name="image" accept="image/*" onChange={handleChange} className="hidden" />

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

                        {/* DESKRIPSI */}
                        <div className="flex flex-col gap-1.5">
                            <label className="text-xs font-bold text-gray-700 flex items-center gap-1.5">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-3.5 text-gray-400">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 9.75a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375m-13.5 3.01c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 0 1 .778-.332 48.294 48.294 0 0 0 5.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
                                </svg>
                                Deskripsi
                            </label>
                            <div className="relative">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4 text-gray-400 absolute left-3 top-3 pointer-events-none">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 9.75a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375m-13.5 3.01c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 0 1 .778-.332 48.294 48.294 0 0 0 5.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
                                </svg>
                                <textarea
                                    name="description" placeholder="Deskripsikan ciri-ciri barang, warna, merek, kondisi terakhir..."
                                    onChange={handleChange} value={data.description || ""}
                                    className="w-full pl-10 pr-4 py-2.5 border-[1.5px] border-gray-200 rounded-xl text-sm font-medium text-gray-900 bg-gray-50 placeholder:text-gray-400 placeholder:font-normal focus:outline-none focus:border-gray-900 focus:bg-white focus:ring-2 focus:ring-gray-900/5 transition-all duration-150 resize-none min-h-[110px]"
                                />
                            </div>
                        </div>

                        {/* DIVIDER + SUBMIT */}
                        <div className="border-t border-gray-100 pt-4 mt-1">
                            <button
                                onClick={handleSend}
                                disabled={loading}
                                className="w-full flex items-center justify-center gap-2 py-3 bg-gray-900 text-white rounded-xl text-sm font-bold hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-150"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="size-4">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 0 1-2.25 2.25M16.5 7.5V18a2.25 2.25 0 0 0 2.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 0 0 2.25 2.25h13.5M6 7.5h3v3H6v-3Z" />
                                </svg>
                                {loading ? "Mengirim..." : "Kirim Laporan"}
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </>
    );
}

export default Report