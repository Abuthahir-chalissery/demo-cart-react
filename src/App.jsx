import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './components/Home'
import Products from './components/Products'
import Summary from './components/Summary'

function App() {
  

  return (
    <>

      <div className='bg-blue-200 w-full h-screen flex flex-col items-center relative'>
        <h1 className='absolute top-10 text-3xl font-semibold'>Cart</h1>
        <div className='w-full h-full max-w-270 max-h-130 mt-20 sm:grid grid-cols-5 p-2'>
          {/* Left */}
          <div className='w-full bg-white h-full col-span-3 rounded-l-md p-10 '>
            <div className='flex justify-between items-center'>
              <h1 className='text-2xl font-semibold'>Shopping Cart</h1>
              <h1 className='text-sm font-semibold text-gray-500'>3 items</h1>
            </div>
            <hr className='w-full text-gray-300 mt-10' />

            {/* Products */}
            <div className='w-full h-auto space-y-5 mt-5'>
              <Products/>
              <Products/>
              <Products/>
            </div>
            <h1 className='mt-10 text-lg font-semibold cursor-pointer text-gray-800 hover:text-black'>← Back to Home</h1>
          </div>


          {/* Right */}
          <div className='w-full bg-gray-400 h-full col-span-2 p-10 rounded-r-md'>
            <Summary/>
          </div>

        </div>
      </div>

    </>
  )
}

export default App
