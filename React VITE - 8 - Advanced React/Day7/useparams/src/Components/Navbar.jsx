import { Link } from "react-router-dom"

const Navbar = () => {
  return (
    <>
    <div className="bg-pink-300 h-20 flex justify-between items-center">
        
        <div className="m-10">
            Logo
      </div>
      <div className="mx-15 flex gap-10">
           <Link to="./">Update</Link>
           <Link to="./Useparams">Useparams</Link>
           <Link to="./Usestate">Usestate</Link>
</div>

    </div>
    
    </>
  )
}

export default Navbar