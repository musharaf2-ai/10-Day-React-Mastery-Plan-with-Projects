import React, { useState } from 'react';
import TodoItems from './TodoItems';

function App() {
  const [input, setInput] = useState('');
  const [items, setItems] = useState([]);


  return (
    <div className='app h-79 w-1/4 bg-amber-200 m-auto mt-20 p-10 rounded-lg shadow-lg'>
      <h1 className='text-3xl font-bold text-center'>To-do-List</h1>
      <div className='my-4 flex gap-2 justify-center'>
        <input className='border-2 border-gray-300 p-2 rounded-lg' type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder='Add a new item'
        />


        <button className='bg-blue-500 text-white p-2 rounded-lg' onClick={() => {
          return setItems((prevItems) => [...prevItems, input]), setInput('');
        }}>
          Add
        </button>
      </div>

      <ul className='list-disc list-inside text-start'>
        {items.map((item, index) => {
          return (
            <TodoItems
              key={index}
              id={index}
              text={item}
            />
          )
        })}
      </ul>
    </div>
  )
}

export default App
