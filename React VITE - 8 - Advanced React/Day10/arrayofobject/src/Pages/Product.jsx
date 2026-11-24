import { useState } from "react"


const Product = () => {

  const [collect,setCollect] =useState([

  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Mouse", price: 500 },
  { id: 3, name: "Keyboard", price: 1500 },
  { id: 4, name: "Monitor", price: 12000 },
  { id: 5, name: "Headphone", price: 2000 }
])

const[totalsum,setTotalsum]=useState(0);
const Addsal=()=>{
   const copy=[...collect]
   const totalsum=copy.reduce((acc,i)=>acc+i.price,0)
   setTotalsum(totalsum)
}



  return (
     <>
      <div className="bg-amber-100 h-100 flex justify-center items-center"> 
      {collect.map((e,i)=>(
        <div key={(i)}>

          <div className=" felx flex-col gap-3 p-7 bg-blue-300 h-40 w-50 mx-5 rounded-3xl border-2 border-black shadow-2xl  text-center  hover:bg-white ">

          <h1>{e.id}</h1>
          <h1>{e.name}</h1>
          <h1>{e.price}</h1>

         </div>
         

         </div>
        
          
 ))}
 <div>
  <button className="bg-black rounded-3xl text-white h-10 w-30" onClick={Addsal}>REDUCE</button>
<h1>
  Total Amount:{totalsum}
</h1>
 </div>
 
</div> 
  

    </>

  )
}

export default Product