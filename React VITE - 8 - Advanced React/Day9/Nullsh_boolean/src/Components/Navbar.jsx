import { Link } from "react-router-dom"


const Navbar = () => {
  return (
   <>
    <div className="bg-lime-200 h-20 flex justify-between items-center">

      
        <div className="flex flex-justify gap-15 p-130  ">
          <Link to="/">Arr </Link>
          <Link to="/Obj">Obj </Link>
          <Link to="/Arrobj">Arrobj </Link>
          <Link to="/Nullish">Nullish </Link>
          <Link to="/Toggle">Toggle </Link>
          <Link to="/NumberuseState">NumberuseState</Link>
          
</div>

</div>
   
   
   </>
  )
}

export default Navbar