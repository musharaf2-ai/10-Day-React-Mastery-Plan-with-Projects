import React from 'react';

function TodoItems(props) {
  return (
    <li
      className={`flex justify-between items-center p-2 border rounded cursor-pointer ${
        props.completed ? 'line-through text-gray-500' : ''
      }`}
    >
      {/* Toggle complete when clicking text */}
      <span onClick={() => props.onToggle(props.id)}>{props.text}</span>

      {/* Delete button */}
      <button
        className="bg-red-500 text-white px-2 py-1 rounded"
        onClick={() => props.onDelete(props.id)}
      >
        ❌
      </button>
    </li>
  );
}

export default TodoItems;
