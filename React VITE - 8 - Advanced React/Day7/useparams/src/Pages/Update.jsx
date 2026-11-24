import { useState } from "react"


const Update = () => {
  let[hooks,setHooks]=useState("node")
 const handleclick=()=>{
  setHooks("word")
 }
  
  return (
    <>
    <div className="mx-5 flex-col gap-10 flex justify-center items-center m-10">


     
      <h1 >
        {hooks}
      </h1>
      

      <button className="bg-green-600 rounded-3xl w-30 h-10 text-white " onClick={handleclick}>update</button>
    </div>


</>
)
}

export default Update