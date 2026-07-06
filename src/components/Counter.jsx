import React from 'react'
import { useState } from 'react'
const Counter = () => {
   const [count, setCount] = useState(0)
   const [stop, setStep] = useState(1)
   const increment = () => {
    setCount(count + 1)
    }

  return (
    <div className='flex flex-col items-center justify-center p-6 bg-gray-50 rounded-2xl mt-10 mx-auto'>
        <h2 className='text-2xl mb-4 font-semibold'>Count: {count}</h2>

        <button onClick = {increment}
        className='px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-blue-600 transition'>
            Increment
        </button>
        <input 
        type='text' value={stop} 
        onChange={(e) => setStep(e.target.value)} 
        className='mt-4 px-2 py-1 border p-2 rounded mb-3 text-center' 
        placeholder='Enter increment value'></input>
    </div>
  )
}

export default Counter