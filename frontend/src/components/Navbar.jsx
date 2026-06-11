import { Link } from "react-router-dom"
import "../styles/Navbar.css"
import { useAuth } from "../context/userContext.jsx"
import { useState } from "react"

function Navbar() {
    const { user } = useAuth()
    const isAdmin = user?.email === import.meta.env.VITE_ADMIN
    const [isOpen, setIsOpen] = useState(false)

    function closeMenu() {
        setIsOpen(false)
    }

    return (
        <>
            <div className={`nav__overlay ${isOpen ? "open" : ""}`} onClick={closeMenu} />
            <nav>
                <div className="nav__logo">
                    <h1 className="logo">FindLt</h1>
                </div>

                <button
                    className="nav__hamburger"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle menu"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

                <div className={`nav__menu ${isOpen ? "open" : ""}`}>
                    <Link to="/" onClick={closeMenu}>Beranda</Link>
                    <Link to="/item" onClick={closeMenu}>Barang Hilang</Link>
                    <Link to="/contact" onClick={closeMenu}>Kontak</Link>

                    {user?.isVerified == true ? (
                        <>
                            <Link to="/report" onClick={closeMenu}>Lapor</Link>
                            <Link to={isAdmin ? "/admin" : "/dashboard"} onClick={closeMenu}>
                                {isAdmin ? "Admin" : "Dashboard"}
                            </Link>
                        </>
                    ) : (
                        <>
                            <Link to="/login" onClick={closeMenu}>Login</Link>
                            <Link to="/signup" onClick={closeMenu}>Sign Up</Link>
                        </>
                    )}
                </div>
            </nav>
        </>
    )
}

export default Navbar
