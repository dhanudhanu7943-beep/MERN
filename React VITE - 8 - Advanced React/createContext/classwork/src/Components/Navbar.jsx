import { Link } from "react-router-dom"

const Navbar = () => {
  return (
    <>
    <div className="bg-sky-500  h-20 flex items-center ">
<div className="flex items-center text-white  gap-15 m-150">
    <Link to="/">Home</Link>
     <Link to="About">About</Link>
      <Link to="Contact">Contact</Link>
     </div>
     </div>
    </>
  )
}

export default Navbar