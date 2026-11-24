import { Route, Routes } from "react-router-dom"
import Navbar from "../Components/Navbar"
import Arr from "../Pages/Arr"
import Obj from "../Pages/Obj"
import Arrobj from "../Pages/Arrobj"
import Nullish from "../Pages/Nullish"
import Toggle from "../Pages/Toggle"
import NumberuseState from "../Pages/NumberuseState"
const Approutes = () => {
  return (
    <>
     <Navbar/>
     
     <Routes>
        <Route path="/" element={<Arr/>}/>
        <Route path="/Obj" element={<Obj/>}/>
        <Route path="/Arrobj" element={<Arrobj/>}/>
        <Route path="/Toggle" element={<Toggle/>}/>
        <Route path="/Nullish" element={<Nullish/>}/>
        <Route path="/NumberuseState" element={<NumberuseState/>}/>



     </Routes>
    
    </>
  )
}

export default Approutes