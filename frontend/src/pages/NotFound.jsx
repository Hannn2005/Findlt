import {Link } from "react-router-dom"

function NotFound() {
    return (
        <>
            <div className="min-h-screen justify-center items-center flex flex-col gap-2">
                <h1 className="text-8xl">404 NOT FOUND</h1>
                <Link to="/" className="text-2xl">Kembali Ke Findlt?</Link>
            </div>
        </>
    )
}
export default NotFound