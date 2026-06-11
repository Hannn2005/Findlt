import emailjs from "@emailjs/browser"
import axios from "axios"
import toast from "react-hot-toast"

export const sendEmail = async (forgetEmail) => {
  const code = Math.floor(100000 + Math.random() * 900000)
  const storage = localStorage.getItem("user")
  const user = storage ? JSON.parse(storage) : null

  const emailToSend = user?.email || forgetEmail

  try {

    await emailjs.send(
      import.meta.env.VITE_MAIL_SERVICE,
      import.meta.env.VITE_MAIL_TEMPLATE,
      { passcode: code, email: emailToSend },
      import.meta.env.VITE_MAIL_KEY
    )


    if (user) {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/auth/sendcode`,
        { vCode: code },
        { withCredentials: true }
      )
    } else {
      await axios.put(
        `${import.meta.env.VITE_API_URL}/auth/forget`,
        { email: forgetEmail, vCode: code }
      )
    }

    toast.success("Kode Verifikasi Terkirim")
  } catch (err) {
    console.log(err)
    toast.error("Kode Verifikasi Gagal Terkirim")
  }
}





