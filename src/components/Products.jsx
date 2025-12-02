import React from 'react'

export default function Products() {
  return (
    <>
    <div className='sm:flex items-center justify-between'>
        <img className='size-20' src="./black-t-shirt.png" alt="black" />
        <div>
            <h1 className='text-sm font-semibold text-gray-500 capitalize'>Shirt</h1>
            <h1 className='text-base font-semibold'>Cotton T-shirt</h1>
        </div>
        <div className='flex gap-2 text-lg font-semibold'>
            <h1 className='cursor-pointer'>-</h1>
            <h1>1</h1>
            <h1 className='cursor-pointer'>+</h1>
        </div>
        <h1 className='text-lg font-semibold'>₹499</h1>
        <button className='border p-1 rounded-md pl-2 pr-2 bg-gray-700 cursor-pointer hover:bg-black text-white'>Delete</button>
    </div>

    <div>
    <hr className='w-full text-gray-300' />

    </div>
    </>
  )
}
