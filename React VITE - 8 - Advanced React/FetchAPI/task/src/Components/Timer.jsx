import { useState } from "react"


const Timer = () => {

  const[count,setCount]=useState(0)
  const[value,setValue]=useState(false)
  const[timer,setTimer]=useState(null)
    

  const handleClick=()=>{
    if(value===false){
        let run=setInterval(()=>{
            setCount(p=>p+1)
        },1000);

        setTimer(run)
        setValue(true)
    }else{
      clearInterval(timer);
      setTimer(null)
      setValue(false)  
    }

  }
  return (
   <>
   <div  className="flex p-4">
    <h2>{count}</h2>
    </div>
    <button className="bg-amber-300 w-15 p-2 m-10 rounded-2xl" onClick={handleClick}>{value?"start":"stop"}</button>
   </>
  )
}

export default Timer