import {useState} from "react"

const Usestate = () => {

const [state,setState]= useState(0)

  return (
    <>
   
   <div className=" bg-mauve-200 flex justify-center items-center  flex-col p-10 h-100">
     <h1>{state}</h1>
  
<div className="flex gap-10">
  <button className="bg-black text-white p-1 rounded w-30 hover:bg-red-500 hover:text-black " onClick={ ()=>setState(state+1) }>Increment</button>
  <button className="bg-black text-white p-1 rounded w-30 hover:bg-red-500 hover:text-black" onClick={ ()=>setState(state-1) }>Decrement</button>
  <button className="bg-black text-white p-1 rounded w-30 hover:bg-red-500 hover:text-black "  onClick={ ()=>setState(0) }>Reset</button>
</div>
 </div>



</>
  )
}


 

export default Usestate