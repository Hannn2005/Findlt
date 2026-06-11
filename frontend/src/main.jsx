import { createRoot } from "react-dom/client";
import App from "./App.jsx"
import { BrowserRouter } from "react-router-dom";
import { UserProvider } from "./context/userContext.jsx";
import { StrictMode } from "react";

import "./styles/index.css"
import CustomToaster from "./config/toaster.config.jsx";

createRoot(document.getElementById('root')).render(
    <BrowserRouter>
        <UserProvider>
            <CustomToaster/>
            <App />
        </UserProvider>
    </BrowserRouter>
)
