import { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import axios from "axios";

function AdminProtectedRoute({ children }) {
  const [auth, setAuth] = useState(null); 
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function checkAuth() {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/auth`, {
          withCredentials: true,
        });

        if (res.data.role === "admin") {
          setAuth(true); 
        } else {
          setAuth(false); 
        }
      } catch (err) {
        setAuth(false);
      } finally {
        setLoading(false);
      }
    }

    checkAuth();
  }, []);

  if (loading) return <div>Loading...</div>; 
  if (!auth) return <Navigate to="/" replace />; 

  return children; 
}

export default AdminProtectedRoute;