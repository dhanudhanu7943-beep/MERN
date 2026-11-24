import { useState } from "react"

const Arr = () => {

  const [detail,setDetail]=useState(["Mern","Java","Python","C++","React"])
  const [colors,setColors]=useState(["Red","Blue","Black"])
  const [fruit,setFruit]=useState(["Apple","Orange","Grapes","Kivi"])

  const [city,setCity]=useState(["Chennai","Sivagangai","Madurai","Bangalur","Trichy"])
 
const handleClick=()=>{
  let copy=[...colors,"Pink"]
 setColors(copy)

}

const handleUpdate=()=>{
  let copy=[...fruit]
  const order= copy.map((e,i)=>{

   if (e=="Apple"){
    return "Mango"
   }
   return e
   
})
  setFruit(order)

}

const handleDelete=()=>{
 setCity(city.filter((e,i)=> e!=="Chennai"?e :""))
  
} 


  return (
    <>
    <div className="bg-purple-300  h-200">
      <h1 className="text-center p-4 font-bold text-2xl">Languages</h1>
     
      {detail.map((e,i)=>(

         <h1 key={(i)}>{e}</h1>
         

      ))}





<div >
    
      <button  className="p-5 bg-black w-20 text-white rounded-2xl m-5 flex justify-center items-center" onClick={handleClick}>ADD</button>
      {colors.map((e,i)=>(
         <p key={i}>{e}</p>
      ))}
      </div>


      <div>
        <button  className="p-5 bg-black w-20 text-white rounded-2xl m-5 flex justify-center items-center" onClick={handleUpdate}>Update</button>
      </div>

      {fruit.map((e,i)=>(
        <p key={i}>{e}</p>
      ))}

<div>
        <button  className="p-5 bg-black w-20 text-white rounded-2xl m-5 flex justify-center items-center" onClick={handleDelete}>Delete</button>
      </div>

      {city.map((e,i)=>(
        <p key={i}>{e}</p>
      ))}

</div>


    
  </>
  )
}

export default Arr