import React from 'react'

const ProductTitle = ({singleProductTitle}) => {
  return (
    <div className='relative group border border-cyan-700 p-6 cursor-pointer'>
        <div className='overflow-hidden aspect-w-1 aspect-h-1 '>
            <img
             src={singleProductTitle?.thumbnail}
              alt={singleProductTitle?.title} 
              className='object-cover w-full h-full transition-all duration-300 group-hover:scale-25'
              />

        </div>
    </div>
  )
}

export default ProductTitle