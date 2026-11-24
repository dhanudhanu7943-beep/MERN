import { useState } from "react"


const Employe = () => {

  const[Emp,setEmp]=useState(
  [{ id: 1, name: "Arun", salary: 25000 },
  { id: 2, name: "Bala", salary: 45000 },
  { id: 3, name: "Kumar", salary: 60000 },
  { id: 4, name: "Vijay", salary: 35000 },
  { id: 5, name: "Priya", salary: 55000 }
  ]

)
const click=()=>{
  let copy=[...Emp]
  const process=copy.filter((e,i)=>e.salary>40000)
  setEmp (process)
}
  return (
   <>

   <div className="bg-purple-300  h-100 flex justify-center items-center ">
     {Emp.map((e,i)=>(

       <div  key={i}>
     <div className="flex flex-col gap-2 p-7 bg-white h-40 w-40 mx-7 justify-center items-center border-2 border-black rounded-2xl">   
       <p >{e.id}</p>
       <p >{e.name}</p>
       <p>{e.salary}</p>

       

</div>
  </div>

     ))}

     <button onClick={click} className="bg-red-500 rounded p-2 text-bold">clickme</button>

   </div>
    
   </>
  )
}

export default Employe