

const Product = () => {

const Product = {id: 105 ,Name:"Barcelet", price:"5000",Brand:"ren", Category:"Accessories"}

  return (
    <>
     <div className="bg-red-700 p-5 my-15 h-50 w-90 mx-10 text-center">
        <p>Product id : {Product.id}</p>
         <p>Product Name :{Product.Name} </p>
          <p>Product Price :{Product.price} </p>
            <p>Product curr prize :{Product.price*0.9} </p>
             <p>Product Brand :{Product.Brand} </p>
              <p>Product Category :{Product.Category} </p>
        
        </div> 
    </>
  )
}

export default Product
