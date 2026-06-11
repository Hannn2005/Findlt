import { useParams, useSearchParams } from "react-router-dom"
import { useState, useEffect, useContext, useRef } from "react"
import { UserContext } from "../context/userContext.jsx"
import { io } from "socket.io-client"
import axios from "axios"

const socket = io("http://localhost:5555")

function Message() {
    const [searchParams] = useSearchParams()
    const [message, setMessage] = useState([])
    const [sendMessage, setSendMessage] = useState("")
    const messagesEndRef = useRef(null)

    const { user } = useContext(UserContext)
    const { itemId } = useParams()

    useEffect(() => {
        socket.emit("joinRoom", {
            username: user.name,
            room: itemId,
            message: sendMessage
        })

        socket.on("received__message", (data) => {
            setMessage(prev => [...prev, { username: data.username, message: data.message }])
        })

        getMessage()
    }, [])

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }, [message])

    async function getMessage() {
        try {
            const res = await axios.get(`${import.meta.env.VITE_API_URL}/message/${itemId}`, { withCredentials: true })
            if (!res) { return }
            const resMap = res.data.map((e) => ({
                username: e.sender.name,
                message: e.text
            }))
            setMessage(prev => [...prev, ...resMap])
        } catch (error) {
            console.log(error)
        }
    }

    async function handleSendMessage() {
        try {
            if (sendMessage.trim().length === 0) { return }

            const res = await axios.post(`${import.meta.env.VITE_API_URL}/message/${itemId}`, {
                text: sendMessage
            }, { withCredentials: true })

            if (!res) { return }

            setMessage(prev => [...prev, { username: user.name, message: sendMessage }])

            socket.emit("send__message", {
                username: user.name,
                room: itemId,
                message: sendMessage
            })
        } catch (error) {
            console.log(error)
        } finally {
            setSendMessage("")
        }
    }

    function handleKeyDown(e) {
        if (e.key === "Enter") handleSendMessage()
    }

    const isMine = (username) => username === user.name

    return (
        <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#f5f5f4", padding: "24px 16px" }}>
            <div style={{ width: "100%", maxWidth: "560px", height: "85vh", background: "#fff", borderRadius: "16px", border: "0.5px solid #e5e5e3", display: "flex", flexDirection: "column", overflow: "hidden" }}>

                
                <div style={{ padding: "14px 16px", borderBottom: "0.5px solid #e5e5e3", display: "flex", alignItems: "center", gap: "12px" }}>

                    <div>
                        <p style={{ margin: 0, fontSize: "14px", fontWeight: "500", color: "#1a1a1a" }}>Room ID: {itemId}</p>

                    </div>
                </div>

               
                <div style={{ flex: 1, overflowY: "auto", padding: "16px", display: "flex", flexDirection: "column", gap: "12px" }}>
                    {message.map((e, i) => (
                        <div key={i} style={{ display: "flex", flexDirection: isMine(e.username) ? "row-reverse" : "row", alignItems: "flex-end", gap: "8px" }}>
                           
                            <div style={{ maxWidth: "65%", display: "flex", flexDirection: "column", alignItems: isMine(e.username) ? "flex-end" : "flex-start" }}>
                                <p style={{ margin: "0 0 4px 4px", fontSize: "11px", color: "#a3a39e" }}>{e.username}</p>
                                <div style={{
                                    background: isMine(e.username) ? "#e6f1fb" : "#f5f5f4",
                                    border: "0.5px solid " + (isMine(e.username) ? "#b5d4f4" : "#e5e5e3"),
                                    borderRadius: isMine(e.username) ? "14px 14px 4px 14px" : "14px 14px 14px 4px",
                                    padding: "9px 13px",
                                    fontSize: "14px",
                                    color: isMine(e.username) ? "#0c447c" : "#1a1a1a",
                                    lineHeight: "1.5",
                                    wordBreak: "break-word"
                                }}>
                                    {e.message}
                                </div>
                            </div>
                        </div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <div style={{ padding: "12px 14px", borderTop: "0.5px solid #e5e5e3", display: "flex", gap: "8px", alignItems: "center" }}>
                    <input
                        type="text"
                        placeholder="Ketik pesan..."
                        value={sendMessage}
                        onChange={e => setSendMessage(e.target.value)}
                        onKeyDown={handleKeyDown}
                        style={{ flex: 1, borderRadius: "20px", padding: "8px 14px", fontSize: "14px", border: "0.5px solid #d1d1ce", outline: "none", background: "#f5f5f4", color: "#1a1a1a" }}
                    />
                    <button
                        onClick={handleSendMessage}
                        disabled={sendMessage.trim().length === 0}
                        style={{ width: "36px", height: "36px", borderRadius: "50%", background: sendMessage.trim().length === 0 ? "#e5e5e3" : "#e6f1fb", border: "none", cursor: sendMessage.trim().length === 0 ? "not-allowed" : "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "background 0.15s" }}
                    >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={sendMessage.trim().length === 0 ? "#a3a39e" : "#185fa5"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="22" y1="2" x2="11" y2="13" />
                            <polygon points="22 2 15 22 11 13 2 9 22 2" />
                        </svg>
                    </button>
                </div>

            </div>
        </div>
    )
}

export default Message