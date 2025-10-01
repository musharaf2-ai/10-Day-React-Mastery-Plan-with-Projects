import React, { useState } from 'react';
import TodoItems from './TodoItems';

function App() {
  const [input, setInput] = useState('');
  const [todos, setTodos] = useState([]);

  // Add new item
  function addItem() {
    if (input.trim() === '') return; // prevent empty
    setTodos((prevTodos) => [
      ...prevTodos,
      { id: Date.now(), text: input, completed: false }
    ]);
    setInput('');
  }

  // Delete item
  function deleteItem(id) {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  }

  // Toggle completion
  function toggleItem(id) {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  return (
    <div className="app h-79 w-1/3 bg-amber-200 m-auto mt-20 p-10 rounded-lg shadow-lg">
      <h1 className="text-3xl font-bold text-center">To-do-List</h1>

      {/* Input Area */}
      <div className="my-4 flex gap-2 justify-center">
        <input
          className="border-2 border-gray-300 p-2 rounded-lg w-full"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a new item"
          onKeyDown={(e) => e.key === 'Enter' && addItem()}
        />
        <button
          className="bg-blue-500 text-white p-2 rounded-lg"
          onClick={addItem}
        >
          Add
        </button>
      </div>

      {/* Todo List */}
      <ul className="list-disc list-inside text-start space-y-2">
        {todos.map((todo) => (
          <TodoItems
            key={todo.id}
            id={todo.id}
            text={todo.text}
            completed={todo.completed}
            onDelete={deleteItem}
            onToggle={toggleItem}
          />
        ))}
      </ul>
    </div>
  );
}

export default App;
