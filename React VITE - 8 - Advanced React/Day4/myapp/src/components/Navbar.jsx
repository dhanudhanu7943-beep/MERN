import {Link} from "react-router-dom"

 


const Navbar = () => {
  return (
    <>
  <div className="flex shadow justify-between   p-5  item center bg-white w-screen h-15 text-center">
    <div className="mx-15" >
      Logo
    </div>
    <div className="mx-15 flex gap-14 text-red-950  ">
      <Link to="./">Home</Link>
      <Link to="./About">About</Link>
      <Link to="./ Service">Service</Link>
      <Link to="./ Contact">Contact</Link>
    </div>
  </div>


  <div class="slider">
        <a class="btn btn-left"><i class="fa-solid fa-caret-left"></i></a>
         <a class="btn btn-right"><i class="fa-solid fa-caret-right"></i></a>
</div>

    </>
  )
}



export default Navbar
