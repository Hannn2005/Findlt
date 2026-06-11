import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  const [isLogin, setLogin] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    async function checkAuth() {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/auth`, {
          withCredentials: true
        });

        if (res.data.isVerified == true) {
          setLogin(true);
        } else {
          setLogin(false);
        }
      } catch (err) {
        setLogin(false);
      }
    }
    checkAuth();
  }, []);

  return isLogin == true ? children : navigate("/login")
}


export default ProtectedRoute