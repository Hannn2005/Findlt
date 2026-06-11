import { useContext, useState } from "react";
import { useEffect } from "react";
import { createContext } from "react";


export const UserContext = createContext()

export function UserProvider({children}){
    const [user,setUser] = useState(()=>{
        const userData = localStorage.getItem("user")
        return userData ? JSON.parse(userData) : null
    })
    
    useEffect(()=>{
        if(user){
            localStorage.setItem("user",JSON.stringify(user))
        }else{
            localStorage.removeItem("user")
        }
    },[user])

    return(
        <UserContext.Provider value={{user,setUser}}>
            {children}
        </UserContext.Provider>
    )
}


export const useAuth = ()=> useContext(UserContext)

