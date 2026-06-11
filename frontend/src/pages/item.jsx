import { useEffect, useState } from "react"
import Card from "../components/ItemCard.jsx"
import "../styles/item.css"
import axios from "axios"
import { useSearchParams } from "react-router-dom"

function Item() {
    const [search, setSearch] = useState()
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(false)

    const [e] = useSearchParams()
    const searchParams = e.get("search")


    async function getData() {
        try {
            const res = await axios.get(`${import.meta.env.VITE_API_URL}/item`)

            if (!res) { return console.log(res.data.message) }

            setData(...data, res.data)

        } catch (error) {
            console.log(error.response.data.message)
        }
    }

    async function searchItem(query) {
        try {
            setLoading(true)
            const res = await axios.get(`${import.meta.env.VITE_API_URL}/item?search=${query}`)
            if (!res) { return console.log(res.data.message) }

            console.log(res.data)
            setData(res.data)
        } catch (error) {
            console.log(error.response.data.message)
        } finally {
            setSearch("")
            setLoading(false)
        }
    }

    useEffect(() => {
        if (searchParams != null) {
            searchItem(searchParams)
        } else {
            getData()
        }
    }, [searchParams])

    return (
        <>
            <div className="bg-[#f0f2f5]">
                <div>
                    <div className="item__search__bg">
                        <div className="item__search__bg__wrapper flex flex-col justify-center items-center gap-5">
                            <div>
                                <h1 className="text-5xl font-bold text-white typewriter__search">Cari Barang Anda</h1>
                            </div>
                            <div className="relative">
                                <input type="text"
                                    placeholder={!loading ? "Search" : "Searching..."}
                                    className="bg-white p-1 border-none input__item"
                                    onChange={(e) => setSearch(e.target.value)} value={search || ""} />

                                <button className="absolute top-1/2 -translate-y-1/2 right-5" onClick={() => searchItem(search)} disabled={loading}>
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
                                        <path fillRule="evenodd" d="M10.5 3.75a6.75 6.75 0 1 0 0 13.5 6.75 6.75 0 0 0 0-13.5ZM2.25 10.5a8.25 8.25 0 1 1 14.59 5.28l4.69 4.69a.75.75 0 1 1-1.06 1.06l-4.69-4.69A8.25 8.25 0 0 1 2.25 10.5Z" clipRule="evenodd" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div >
                    <div className="item__main__container">
                        {
                            data.map(e => (<Card key={e._id} {...e}  />))
                        }

                        {
                            data.length == 0 && (<h1 className="font-bold text-2xl lg:text-5xl whitespace-nowrap">Barang Tidak ditemukan </h1>)
                        }
                    </div>
                </div>
            </div>
        </>
    )
}

export default Item