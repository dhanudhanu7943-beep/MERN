import { Routes,Route } from "react-router-dom"
import Usestate from "../Pages/Usestate"
import Useparams from "../Pages/Useparams"
import Update from "../Pages/Update"
import Navbar from "../Components/Navbar"

export const Approutes = () => {
  return (
    <>
    <Navbar/>
    <Routes>
    <Route path="/" element={<Update/>} />
     <Route path="/Useparams" element={<Useparams/>} />
     <Route path="/Usestate" element={<Usestate/>} />
     </Routes>

    
    </>
  )
}

