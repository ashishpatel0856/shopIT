import React, { useContext, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ShopingCartContext } from '../cotext/ShopingCartContext';

const ProductDetailsPage = () => {
    const {id} = useParams();
    const navigate = useNavigate();
    const {ProductDetails,setLoading,loading, setProductDetails,handleAddToCart} = useContext(ShopingCartContext)

    async function fetchProductDetails() {
        const apiResponse = await fetch(`https://dummyjson.com/products/${id}`);
        const result = await apiResponse.json();
       
        if(result){
           setProductDetails(result);
           setLoading(false)
        }
        
    }
    useEffect(() =>{
          fetchProductDetails();
    },[id]);

    console.log(ProductDetails)

    // function handlegotoCart(){
    //   navigate("/cart-list")
    // }

    if(loading) return <h1>Product details loading! please wait</h1>
  return (
    <div>
        <div className='p-6 lg:max-w-7xl max-w-4xl mx-auto'>
          <div className='grid items-center grid-cols-1 lg:grid-cols-5 gap-12 shadow-sm p-6'>
            <div className='lg:col-span-3 w-full lg:sticky top-0 text-center'>
              <div className='px-4 py-10 rounded-xl shadow-lg relative'>
                <img className='w-4/5 rounded object-cover'
                src={ProductDetails?.thumbnail}
                alt={ProductDetails?.title}
                 />
              </div>
              <div className='mt-6 flex flex-wrap justify-center gap-6 mx-auto'>
                {
                  ProductDetails?.images?.length ?
                  ProductDetails?.images.map(image=> 
                    <div className='rounded-xl p-4 shadow-md' key={image}>
                     
                      <img className='w-24 cursor-pointer' src={image} alt="Product secondary image" />
                    </div>
                  ) :null
                }
              </div>
            </div>

            <div className='lg:col-span-2'>
              <h2 className='text-2xl font-extrabold text-[#333333]'>
                {ProductDetails?.title}
              </h2>

              <div className="flex flex-wrap gap-4 mt-4">
                <p className='text-xl font-bold'>${ProductDetails?.price}</p>
              </div>

              <div>
                <button  onClick= {() => handleAddToCart(ProductDetails)}
                className='mt-5 min-w-[200px] px-4 py-3 border border-[#333] bg-transparent text-sm font-semibold rounded'>Add to Cart</button>
              </div>
            </div>
          </div>
        </div>
    </div>
  )
}

export default ProductDetailsPage