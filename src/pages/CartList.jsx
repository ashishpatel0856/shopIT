import React, { useContext } from 'react'
import { ShopingCartContext } from '../cotext/ShopingCartContext'

const CartListPage = () => {

  const {cartItems} = useContext(ShopingCartContext)
  return (
    <div className='max-w-5xl mx-auto max-md:max-w-xl py-4'>
      <h1 className='text-2xl font-bold text-gray-800 text-center'>My Cart Page</h1>

      <div className='grid md:grid-cols-3 gap-8 mt-12'>
        <div className='md:col-span-2 space-y-4'>

        </div>

        <div className='bg-gray-100 rounded-sm p-4 h-max'>
          <h3 className='text-xl font-extrabold text-gray-950'>Order Summary</h3>
        </div>
      </div>
    </div>
  )
}

export default CartListPage