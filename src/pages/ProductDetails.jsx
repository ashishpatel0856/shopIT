import React, { useEffect } from 'react'
import { useParams } from 'react-router-dom'

const ProductDetailsPage = () => {
    const {id} = useParams();

    async function fetchProductDetails() {
        const apiResponse = await fetch(`https://dummyjson.com/products/${id}`);
        const result = await apiResponse.json();
        console.log(result)

        
    }
    useEffect(() =>{

    },[id])
  return (
    <div>
        product details page
    </div>
  )
}

export default ProductDetailsPage