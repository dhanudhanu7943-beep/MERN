import { Route, Routes } from "react-router-dom"
import Home from "../Components/Home"
import About from "../Components/About"
import Contact from "../Components/Contact"
import Navbar from "../Components/Navbar"

export const Approutes = () => {
  return (

    <>
    <Navbar/>
    <Routes>

        <Route path="/" element={<Home/>}/>
          <Route path="/About" element={<About/>}/>
            <Route path="/Contact" element={<Contact/>}/>
    </Routes>
    
    
    
    </>
    
  )
}
