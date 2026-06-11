import { Routes, Route } from "react-router-dom"

import Login from "./pages/login.jsx"
import Dashboard from "./pages/dashboard.jsx"
import Home from "./pages/home.jsx"
import Item from "./pages/item.jsx"
import Contact from "./pages/contact.jsx"
import NotFound from "./pages/NotFound.jsx"
import SignUp from "./pages/signup.jsx"
import Admin from "./pages/admin.jsx"
import About from "./pages/about.jsx"
import Report from "./pages/report.jsx"
import ItemDetail from "./pages/item_detail.jsx"
import Navbar from "./components/Navbar.jsx"
import Message from "./pages/message.jsx"

import ProtectedRoute from "./components/UserprotectedRoute.jsx"
import AdminProtectedRoute from "./components/AdminProtectedRoute.jsx"


function Layout({ children }) {
  return (
    <>
      <Navbar />
      {children}
    </>
  )
}

function App() {
  return (
    <Routes>
      {/* routes pake navbar */}
      <Route path="/" element={<Layout><Home /></Layout>} />
      <Route path="/item" element={<Layout><Item /></Layout>} />
      <Route path="/contact" element={<Layout><Contact /></Layout>} />
      <Route path="/about" element={<Layout><About /></Layout>} />
      <Route path="/item/:id" element={<Layout><ItemDetail /></Layout>}></Route>


      {/* user login,signup */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />

      {/* protected route */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Layout>
              <Dashboard />
            </Layout>
          </ProtectedRoute>
        }
      />

      <Route path="/message/:itemId" element=
        {
        <ProtectedRoute>
          <Layout>
            <Message/>
          </Layout>
        </ProtectedRoute>
      }/>

      <Route
        path="/report"
        element={
          <ProtectedRoute>
            <Layout>
              <Report />
            </Layout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin"
        element={
          <AdminProtectedRoute>
            <Layout>
              <Admin />
            </Layout>
          </AdminProtectedRoute>
        }
      />

      {/* not found */}
      <Route path="*" element={<NotFound />} />

    </Routes>
  )
}

export default App