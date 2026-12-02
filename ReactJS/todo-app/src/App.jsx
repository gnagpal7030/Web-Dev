
import { useState } from 'react';
import './App.css'

function App() {

  const [todosDB, setTodosDB] = useState([]);
  const [currentTODO, setCurrentTODO] = useState("");

  const handleTodoChange = (e) => {
    setCurrentTODO(e.target.value);
  }

  const addTodo = () => {
    setTodosDB([...todosDB, currentTODO]);
    setCurrentTODO('');
  };

  const deleteTodo = (todoToDelete) => {
    setTodosDB((prevTODODB) => prevTODODB.filter((todo) => todo !== todoToDelete));
  }

  const markTodoAsDone = () => {

  }

  return (
    <>
      <section className='mt-2 text-center mx-auto border-2 rounded-2xl w-2xl p-2 bg-amber-200'>
        <h1 className='text-3xl font-bold'>Todo App</h1>
        <div className='p-4 flex justify-between'>
          <input type="text" value={currentTODO} placeholder='Enter your task here... ' onChange={handleTodoChange} />
          <button className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-4 rounded-full' onClick={addTodo}>Add</button>
        </div>
        <hr />
        <div className='mt-3'>
          <ul className='space-y-2'>
            {todosDB.map((todo, index) => (
              <li key={index} className='rounded-2xl border-2 p-2 flex justify-between bg-amber-300'>
                <p>{todo}</p>
                <div className='space-x-1'>
                  <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-2 rounded-full" onClick={markTodoAsDone}>
                    Done
                  </button>
                  <button onClick={() => deleteTodo(todo)} className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded-full">
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section >
    </>
  )
}

export default App
