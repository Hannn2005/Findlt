import axios from "axios"
import { useState } from "react"
import { useAuth } from "../context/userContext.jsx"
import { useNavigate } from "react-router-dom"
import toast from "react-hot-toast"

function Contact() {
    const [input, setInput] = useState({})
    const [loading, setLoading] = useState(false)
    const { user } = useAuth()
    const navigate = useNavigate()

    async function handleSend() {
        try {
            if (!user) { return navigate("/login") }

            setLoading(true)

            const res = await axios.post(`${import.meta.env.VITE_API_URL}/user/contact`, {
                subject: input.subject,
                body: input.body
            }, { withCredentials: true })

         

            if (!res) { return console.log("error sending contact message") }

            toast.success("Pesan Berhasil Dikirim")

        } catch (error) {
            console.log(error)
            toast.error("Pesan Gagal Terkirim")
        } finally {
            setLoading(false)
            setInput({})
        }
    }





    return (
        <div className="min-h-screen bg-[#f0f2f5] flex items-start justify-center px-4 py-20">
            <div className="w-full max-w-[520px]">


                <h1 className="text-3xl font-extrabold text-gray-900 mb-1 justify-self-center ">Kontak FindIt</h1>
                <p className="text-sm font-medium text-gray-500 mb-6 text-center">
                    Ada pertanyaan atau masalah? Kirimkan pesan dan kami akan segera merespons.
                </p>

                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-7 flex flex-col gap-4">


                    <div className="grid grid-cols-2 gap-3">
                        {[
                            {
                                icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4 text-gray-400 flex-shrink-0"><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" /></svg>,
                                label: "Email", value: "findltadministrator@gmail.com"
                            },
                            {
                                icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4 text-gray-400 flex-shrink-0"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg>,
                                label: "Respons", value: "1-2 hari kerja"
                            },
                        ].map((chip) => (
                            <div key={chip.label} className="flex items-center gap-2.5 bg-gray-50 border border-gray-100 rounded-xl px-3.5 py-2.5">
                                {chip.icon}
                                <div>
                                    <p className="text-xs font-bold text-gray-700">{chip.label}</p>
                                    <p className="text-xs break-all text-gray-400 font-medium">{chip.value}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="border-t border-gray-100"></div>


                    <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-gray-600 uppercase tracking-widest">Subjek</label>
                        <input
                            type="text" name="subject"
                            placeholder="cth. Masalah login, Laporan tidak muncul..."
                            onChange={(e) => setInput({ ...input, [e.target.name]: e.target.value })}
                            value={input.subject || ""}
                            className="w-full px-4 py-2.5 border-[1.5px] border-gray-200 rounded-xl text-sm font-medium text-gray-900 bg-gray-50 placeholder:text-gray-400 placeholder:font-normal focus:outline-none focus:border-gray-900 focus:bg-white focus:ring-2 focus:ring-gray-900/5 transition-all duration-150"
                        />
                    </div>


                    <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-gray-600 uppercase tracking-widest">Pesan</label>
                        <textarea
                            name="body"
                            placeholder="Ceritakan masalah atau pertanyaan kamu secara detail..."
                            onChange={(e) => setInput({ ...input, [e.target.name]: e.target.value })}
                            value={input.body || ""}
                            className="w-full px-4 py-2.5 border-[1.5px] border-gray-200 rounded-xl text-sm font-medium text-gray-900 bg-gray-50 placeholder:text-gray-400 placeholder:font-normal focus:outline-none focus:border-gray-900 focus:bg-white focus:ring-2 focus:ring-gray-900/5 transition-all duration-150 resize-none min-h-[150px]"
                        />
                        <p className="text-xs text-gray-400">Semakin detail, semakin cepat kami bisa membantu.</p>
                    </div>


                    <button
                        onClick={handleSend}
                        disabled={loading}
                        className="w-full flex items-center justify-center gap-2 py-3 bg-gray-900 text-white rounded-xl text-sm font-bold hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-150"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="size-4">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
                        </svg>
                        {loading ? "Mengirim..." : "Kirim Pesan"}
                    </button>
                </div>

                <p className="text-center text-xs text-gray-400 mt-4">
                    Dengan mengirim pesan, kamu menyetujui kebijakan privasi FindIt.
                </p>

            </div>
        </div>
    );
}

export default Contact





