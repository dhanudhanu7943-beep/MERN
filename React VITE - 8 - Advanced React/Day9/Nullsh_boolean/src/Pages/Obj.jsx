import { useState } from "react"


const Obj = () => {

  const [detail,setDetail]=useState({Name:"Dhanu",Age:21,City:"Chennai"})
  const [product,setProduct]=useState({model: "iPhone 16", brand: "Apple",price: 80000,color: "Black"})
  
  const handleClick=()=>{
    setDetail({...detail,Country:"India"})

  }
  const handleUpdate=()=>{
    setProduct({...product,price:10000})
    
  }


  const handleDelete=()=>{
   setProduct({...product,color:""})

  }

  

  return (
    <>
    <div>
     <button className="bg-amber-300 w-20 m-10 p-3 rounded-2xl border-black border-2" onClick={handleClick}>Add</button>
     <p>{detail.Name}</p>
     <p>{detail.Age}</p>
     <p>{detail.City}</p>
     <p>{detail.Country}</p>
</div>

<div>
 <button className="bg-amber-300 w-20 m-10 p-3 rounded-2xl border-black border-2" onClick={handleDelete}>Delete</button>
 <p>{product.model}</p>
 <p>{product.brand}</p>
 <p>{product.price}</p>
 <p>{product.color}</p>


</div>

  <div>
    <button className="bg-amber-300 w-20 m-10 p-3 rounded-2xl border-black border-2" onClick={handleUpdate}>Update</button>
  <p>{product.model}</p>
 <p>{product.brand}</p>
 <p>{product.price}</p>
 <p>{product.color}</p>

    </div>  


    
    
    
</>
  )
}

export default Obj