import { Route, Routes } from "react-router-dom"
import Navbar from "../Components/Navbar"
import Employe from "../Pages/Employe"
import Product from "../Pages/Product"
import Student from "../Pages/Student"


const Approtues = () => {
  return (
    <>
    <Navbar/>

    <Routes>
     <Route  path="/" element={<Employe/>}/>
      <Route  path="/Product" element={<Product/>}/>
      <Route  path="/Student" element={<Student/>}/>

    </Routes>
    
    </>
  )
}

export default Approtues