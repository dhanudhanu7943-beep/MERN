import { useState } from "react"


const Student = () => {

  const[list,setList]=useState([
  { id: 1, name: "Arun", marks: 75 },
  { id: 2, name: "Bala", marks: 85 },
  { id: 3, name: "Kumar", marks: 65 }
])
const handleAdd=()=>{
  const copy=[...list]
  const add={ id: 4, name: "Priya", marks: 90 }
  copy.push(add)
  setList(copy)
}

const handleUpdate = (eid)=>{
   setList((p)=>[...p].map((e,i)=>i==eid?{...e,marks:95}:e))
}

const handleDelete=()=>{

}

  return (
    <>
    <div className="bg-amber-200 h-100 flex justify-center items-center ">
      {list.map((e,i)=>(
           <div key={(i)}>

         <div className="gap-7 p-8 mx-6 bg-white h-30 w-40 border-2 border-pink-400 rounded-2xl">   
          <p>{e.id}</p>
          <p>{e.name}</p>
          <p>{e.marks}</p>
     <button className="bg-green-500 text-white flex flex-justify m-7 p-3 mx-0 text-center items-center rounded-3xl h-10 w-25" onClick={()=>handleUpdate(i)}>Update</button>
    <button className="bg-black  text-white rounded-3xl h-10 w-25"onClick={()=>handleDelete(i)}>Delete</button>
     
     </div>
     </div>


          
          ))}


    
     <button className="bg-red-500 rounded-3xl h-10 w-25"onClick={handleAdd}>Add</button>
    </div>
    
    </>
  )
}

export default Student






