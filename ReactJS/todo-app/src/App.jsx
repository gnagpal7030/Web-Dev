
import { useState, useEffect, createContext, useContext } from 'react';
import './App.css'
import ParentComponent from "./components/ParentComponent.jsx";
import MyContext from './components/MyContext.jsx';

function App() {

  useEffect(() => {
    console.log("Components are correctly rendered");
    setTodosDB([{ todoName: "Sleep", isDone: false }, { todoName: "Eat", isDone: false }, { todoName: "Study", isDone: false }]);
  }, []);


  const [todosDB, setTodosDB] = useState([]);
  const [currentTODO, setCurrentTODO] = useState({ todoName: '', isDone: false });
  const [myCar, setMyCar] = useState("Fiat");

  // Forms Code
  const [name, setName] = useState('');
  const [mytxt, setMytxt] = useState("");
  const [inputs, setInputs] = useState({});

  function handleChange(e) {
    setName(e.target.value);
  }

  function handleChangeTextArea(e) {
    setMytxt(e.target.value);
  }

  const handleChangeOther = (e) => {
    const target = e.target;
    const value = target.type === 'checkbox' ? target.checked : target.value;
    setInputs(values => ({ ...values, [target.name]: value }))
    /*
    
    {
      name : "Gaurav",
      tomato : true,
      onion : false
    }

    */
  }

  const handleSubmitOther = (event) => {
    let fillings = '';

    if (inputs.tomato) {
      fillings += 'tomato'
    };

    if (inputs.onion) {
      if (inputs.tomato) {
        fillings += ' and ';
      }
      fillings += 'onion';
    }

    if (fillings == '') {
      fillings = 'no fillings';
    }
    alert(`${inputs.firstname} wants a burger with ${fillings}`);
    event.preventDefault();
  };

  const handleSelectChange = (event) => {
    setMyCar(event.target.value)
  }

  function handleSubmit(e) {
    e.preventDefault();
    alert(name);
  }

  const handleTodoChange = (e) => {
    setCurrentTODO({ todoName: e.target.value, isDone: false });
  }

  const addTodo = () => {
    setTodosDB((prev) => [
      ...prev,
      { todoName: currentTODO.todoName, isDone: false },
    ]);
    setCurrentTODO({ todoName: '', isDone: false });
  };

  const deleteTodo = (todoToDelete) => {
    setTodosDB((prevTODODB) => prevTODODB.filter((todo) => todo.todoName !== todoToDelete));
  }

  const markTodoAsDone = (todoToMarkDone) => {
    setTodosDB((prev) =>
      prev.map((todo) =>
        todo.todoName === todoToMarkDone ? { ...todo, isDone: !todo.isDone } : todo
      )
    );
  };

  return (
    <>
      <section className='mt-2 text-center mx-auto border-2 rounded-2xl w-2xl p-2 bg-amber-200'>
        <h1 className='text-3xl font-bold'>Todo App</h1>
        <div className='p-4 flex justify-between'>
          <input type="text" value={currentTODO.todoName} placeholder='Enter your task here... ' onChange={handleTodoChange} />
          <button className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-4 rounded-full' onClick={addTodo}>Add</button>
        </div>
        <hr />
        <div className='mt-3'>
          <ul className='space-y-2'>
            {todosDB.map((todo, index) => (
              <li key={index} className='rounded-2xl border-2 p-2 flex justify-between bg-amber-300'>
                <p className={todo.isDone ? 'line-through text-gray-400' : ''}>
                  {todo.todoName}
                </p>
                <div className='space-x-1'>
                  <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-2 rounded-full" onClick={() => markTodoAsDone(todo.todoName)}>
                    {todo.isDone ? "Reset" : "Done"}
                  </button>
                  <button onClick={() => deleteTodo(todo.todoName)} className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded-full">
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section >

      {/* Forms in react */}
      {
        /* Controlled/uncontrolled inputs, form submission, textareas, selects, checkboxes, and radio buttons
  
        Form libraries overview (React Hook Form, Formik) and schema validation with Zod - use in Ecommerce website

        In React, controlled inputs have their values managed directly by React state, while uncontrolled inputs let the browser DOM manage their own internal state

        Controlled Inputs - Use States - re-rendering
        Uncontrolled Inputs - Using reference - useRef - pull the value when we only need it - no re-rendering
        */
      }
      <section className='bg-amber-200 mt-2'>

        <form onSubmit={handleSubmit}>
          <label>Enter your name:
            <input
              type="text"
              value={name}
              onChange={handleChange}
              className='bg-red-300 p-2 mt-2 border-2 rounded-2xl'
            />
          </label>
          <p>Current value: {name}</p>

          <input type="submit" className='border-2 p-2 rounded-2xl border-amber-50' />

          <label>Write here:
            <textarea
              value={mytxt}
              onChange={handleChangeTextArea}
            />
          </label>
          <p>Current value: {mytxt}</p>


          <select value={myCar} onChange={handleSelectChange}>
            <option value="Ford">Ford</option>
            <option value="Volvo">Volvo</option>
            <option value="Fiat">Fiat</option>
          </select>
        </form>

        <form onSubmit={handleSubmitOther}>
          <label>My name is:
            <input
              type="text"
              name="firstname"
              value={inputs.firstname}
              onChange={handleChangeOther}
              className='bg-amber-50'
            />
          </label>

          <p>I want a burger with:</p>
          <label>Tomato:
            <input
              type="checkbox"
              name="tomato"
              checked={inputs.tomato}
              onChange={handleChangeOther}
            />
          </label>
          <label>Onion:
            <input
              type="checkbox"
              name="onion"
              checked={inputs.onion}
              onChange={handleChangeOther}
            />
          </label>
          <br />
          <button type="submit" className='bg-amber-400 rounded-2xl p-2'>Submit</button>
        </form>

        {/* TODO: Implement with Radio Buttons - https://www.w3schools.com/react/react_forms_radio.asp */}

      </section>

      {/* Props Drilling*/}
      {/* <section>
        <ParentComponent dataNeededByGrandChild={"mock-data"} />
      </section> */}

      {/* Fix using context */}
      <MyContext>
        <ParentComponent />
      </MyContext>
    </>
  )
}

export default App