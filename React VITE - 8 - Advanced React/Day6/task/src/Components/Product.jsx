

const Product = () => {

    const product=
  {id:101, Name:"AC", Price:40000,Brand:"Samsung", Catagory:"Electronics"};

    
  return (
    <>
 
 <div className="bg-pink-200 h-60 w-100 flex justify-center items-center text-center flex-col m-10 rounded-2xl border-2">
    
    <p>Product id: {product.id}</p>
    <p>Product Name: {product.Name}</p>
    <p>Product Originalprice: {product.Price}</p>
    <p>Product Discount Price: {product.Price *0.9}</p>
    <p>Product Brand: {product.Brand}</p>
    <p>Product Catagory: {product.Catagory}</p>
   
</div>
 
    </>
  )
}

export default Product