import React, {useState} from 'react'

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='App  justify-center text-center mt-20 '>
      <h1 className='text-3xl font-bold '>{count}</h1>
      <div className='space-x-4 mt-6'>
      <button className='bg-blue-500 text-white px-4 py-2 rounded' onClick={() => setCount(count + 1)}>
        Increment 
      </button>
      <button className='bg-red-500 text-white px-4 py-2 rounded' onClick={() => setCount(count - 1)}>
        Decrement
      </button>
      </div>
    </div>
  )
}
