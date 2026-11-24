

const Array = () => {
 const arr=["Deeps","Moni","Anpu","Bhuvi","Abi"]

  return (
   <>
   <ol className="bg-black text-white h-40 w-50 flex justify-center items-center flex-col m-10 rounded-2xl border border-pink-700 border-2">
      {arr.map((e,i)=>(
     <li key={i+1}>{i+1} .{e}</li>

      ))}                                                                      
</ol>
   </>
  )
}

export default Array