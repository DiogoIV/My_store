import { Outlet, Navigate } from "react-router-dom"
import { AuthContext } from "../../Context/authContext/AuthContext"
import { useContext } from "react"



function Rotaprotegida () {

    const {isAuthenticated} = useContext(AuthContext)
      
    return (
        
        isAuthenticated ? <Outlet/> : <Navigate to="/login" replace/> 
     

    )

}

export default Rotaprotegida