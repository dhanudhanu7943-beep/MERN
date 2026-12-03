import { Link } from "react-router-dom"


const Navbar = () => {
  return (
   <>
   <div className="bg-black text-white h-20" >
    <div className="flex p-5  text-center mx-70 gap-10">
     <Link to="/" >Student</Link>
     <Link to="/Global" >Global</Link>
     <Link to="/Searchfilter" >Searchfilter</Link>
     <Link to="/Stopwatchapplication" >Stopwatchapplication</Link>
     <Link to="/Employe" >Employe</Link>
     <Link to="/Todo list" >Todolist</Link>
</div>


   </div>
   
   
   </>
  )
}

export default Navbar