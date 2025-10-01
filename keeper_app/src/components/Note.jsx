import React from 'react'

function Note(props) {
  return (
    <div className='note border border-gray-300 p-4 m-4 rounded-lg shadow-lg w-1/2 mx-auto'>
      <h2 className='text-xl font-bold mb-2'>{props.title}</h2>
      <p>{props.content}</p>
      <button className='bg-red-500 text-white p-2 rounded' onClick={() => props.onDelete(props.id)}>Delete</button>
    </div>
  )
}

export default Note
