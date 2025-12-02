import React from 'react'

export default function Summary() {
  return (
    <div className='w-full h-auto flex flex-col justify-between '>
        <h1 className='text-2xl font-semibold'>Summary</h1>
        <hr className='w-full text-gray-300 mt-10' />

        <div className='w-full h-full gap-15  flex flex-col'>
            <div className='flex justify-between mt-5 text-lg font-semibold uppercase'>
                <h1>Items 3</h1>
                <h1>₹1497</h1>
            </div>

            <div>
                <h1>SHIPPING</h1>
                <input className='w-full h-auto ' placeholder='Enter the address' type="text" />
            </div>

            <div>
                <h1>COUPEN CODE </h1>
                <input className='w-full h-auto ' placeholder='Enter the coupen' type="text" />
            </div>

            <div className='flex justify-between mt-5 text-lg font-semibold uppercase'>
                <h1>TOTAL PRICE</h1>
                <h1>₹1500</h1>
            </div>

            <button>CHECKOUT</button>

        </div>
    </div>
  )
}
