import { Link } from "react-router-dom"


const Navbar = () => {
  return (
    <>
    <div className="bg-black h-20 text-white flex justify-between items-center">
      <div className="m-10">Logo</div>

      <div className="flex  justify-between gap-10 p-10">

        <Link to="/">Employe</Link>
        <Link to="/Product">Product</Link>
        <Link to="/Student">Student</Link>
      </div>


      </div>
    
    
 </>
  )
}

export default Navbar