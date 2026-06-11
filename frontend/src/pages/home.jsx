import { useState } from "react"
import "../styles/home.css"
import { Link, useNavigate } from "react-router-dom"

function Home() {
    const [search, setSearch] = useState()
    const navigate = useNavigate()

    return (
        <>
            <div className="wrapper">
                <div className="bg">
                    <div className="flex flex-col justify-center items-center">
                        <div className="min-h-screen flex flex-col justify-center items-center gap-10 px-4 text-center">
                            <div className="flex flex-col items-center lg:gap-10 gap-2">
                                <h1 className="text-2xl sm:text-2xl md:text-3xl lg:text-7xl lg:leading-tight text-white font-bold leading-10 ">
                                    Temukan <span className="head">Barang Hilang</span> Anda Disini
                                </h1>
                                <div className="flex justify-center px-2">
                                    <h2 className="text-xl sm:text-2xl md:text-3xl text-white typewriter">
                                        Laporkan kehilangan anda atau <span className="sub">bantu orang lain </span>menemukan miliknya.
                                    </h2>
                                </div>
                            </div>

                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Cari Barang Anda"
                                    className="search w-full md:min-w-[90vw] lg:min-w-[50vw] pr-12"
                                    onChange={(e) => setSearch(e.target.value)}
                                />

                                <div className="absolute right-5 top-1/2 -translate-y-1/2 z-10">
                                    <svg
                                        onClick={() => navigate(`/item?search=${search}`)}
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        strokeWidth={1.1}
                                        stroke="black"
                                        className="lg:size-8 size-6 cursor-pointer"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
                                        />
                                    </svg>
                                </div>
                            </div>

                            <div className="flex gap-1">
                                <Link to="/report">
                                    <button className="flex gap-2 items-center report ">
                                        <h2 className="font-bold">Buat Laporan Sekarang</h2>
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
                                            <path d="M21.731 2.269a2.625 2.625 0 0 0-3.712 0l-1.157 1.157 3.712 3.712 1.157-1.157a2.625 2.625 0 0 0 0-3.712ZM19.513 8.199l-3.712-3.712-8.4 8.4a5.25 5.25 0 0 0-1.32 2.214l-.8 2.685a.75.75 0 0 0 .933.933l2.685-.8a5.25 5.25 0 0 0 2.214-1.32l8.4-8.4Z" />
                                            <path d="M5.25 5.25a3 3 0 0 0-3 3v10.5a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3V13.5a.75.75 0 0 0-1.5 0v5.25a1.5 1.5 0 0 1-1.5 1.5H5.25a1.5 1.5 0 0 1-1.5-1.5V8.25a1.5 1.5 0 0 1 1.5-1.5h5.25a.75.75 0 0 0 0-1.5H5.25Z" />
                                        </svg>
                                    </button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Home
