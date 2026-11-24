

const Stdprofile = () => {

const detail={Name:"Dhanu", Age:21, Course:"Mernstack", City:"Chennai"}
  return (
    <>

    <div className="bg-blue-400 h-50 w-60 flex justify-center items-center flex-col m-10 rounded-3xl ">
  <div>Student Name: {detail.Name}</div>
  <div>Student Age:{detail.Age}</div>
  <div>Student City:{detail.City}</div>
  <div>Student Course:{detail.Course}</div>
</div>
    </>
  )
}

export default Stdprofile