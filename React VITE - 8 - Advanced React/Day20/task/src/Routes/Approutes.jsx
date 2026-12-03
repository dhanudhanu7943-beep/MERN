import { Route, Routes } from "react-router-dom"

import Global from "../Pages/Global "
import Searchfilter from "../Pages/Searchfilter"
import Stopwatchapplication from "../Pages/Stopwatchapplication"
import Todolist from "../Pages/Todolist "
import Navbar from "../Component/Navbar"

import Student from "../Pages/Student"


const Approutes = () => {
  return (
   <>
   <Navbar/>
    
   <Routes>

    <Route  path="/" element={<Student/>}/>
    <Route  path="/Global" element={<Global />}/>
    <Route  path="/Searchfilter"  element={< Searchfilter/>}/>
    <Route  path="/StopWatchapplication"  element={<Stopwatchapplication/>}/>
    <Route  path="/Employe"  element={<Employe/>}/>
    <Route  path="/Todolist"  element={<Todolist/>}/>



   </Routes>
   
   
   </>
  )
}

export default Approutes