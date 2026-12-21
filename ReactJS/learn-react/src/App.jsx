import './App.css'
import Card from './components/Card';
import Item from './components/Item';
import ChildrenProps from './components/ChildrenProps';
import { useState, Suspense, lazy, useRef, useReducer, useMemo } from 'react';
import Loading from './components/Loading';

async function asyncdelayForDemo(promise) {
  return new Promise(resolve => {
    setTimeout(resolve, 3000);
  }).then(() => promise);
}

const LazyItem = lazy(() => asyncdelayForDemo(import('./components/Item')));

function App() {


  const products = [
    { productName: "Macbook", productPrice: "$12" },
    { productName: "Iphone", productPrice: "$15" },
    { productName: "Ipad", productPrice: "$20" },
  ];

  const [showPreview, setshowPrevew] = useState(false);

  const initialState = { count: 0 };

  function reducer(state, action) {
    switch (action.type) {
      case 'increment':
        return { count: state.count + 1 };
      case 'decrement':
        return { count: state.count - 1 };
      case 'reset':
        return initialState;
      default:
        throw new Error('Unknown action');
    }
  }

  const [state, dispatch] = useReducer(reducer, initialState);

  const produdctName = "Macbook";
  const productDescription = "m4 chip"
  const myRedClass = "red-color";
  const showProductPrice = true;
  const productPrice = "$12";
  const inputRef = useRef(null);

  const handleFocus = () => {
    // Access the actual DOM node via .current
    inputRef.current.focus();
  };

  function computeExpensiveValue(a, b) {
    return a + b; // Mock heavy expensive operation
  }

  let a = 10, b = 20;
  const cachedValue = useMemo(() => {
    return computeExpensiveValue(a, b);
  }, [a, b]);

  const triggerAlert = () => {
    alert("You clicked the button");
  }

  const triggerWithArguments = (name) => {
    alert("Good morning, " + name);
  }

  const receiveEventObject = (name, e) => {
    console.log(name);
    console.log(e);
  }

  const mystyles = {
    color: "red",
    fontSize: "20px",
    backgroundColor: "lightyellow",
  };

  return (
    <>
      {/* <h1 className={myRedClass}>Product Name : {produdctName}</h1>
      <p style={mystyles}>Product Description: {productDescription}</p>
      <b>{showProductPrice ? productPrice : "Price not available"}</b> */}
      <Card productName={"Iphone"} productPrice={"$12"} />
      <Card productName={"Ipad"} productPrice={"$13"} />
      <Card productName={"Macbook"} productPrice={"$14"} />
      <Card productName={"Iphone Duo"} productPrice={"$15"} />

      <Item itemName="Laptop" itemDescription="This works fine. " />
      {/* We can even send arrays and objects */}

      <ChildrenProps>
        <Card productName={"Children Props Product"} />
      </ChildrenProps>

      {/* Events */}
      <h1>Events in React Js</h1>
      <button onClick={triggerAlert}>Click to show alert</button>
      <button onClick={() => { console.log("I was clicked") }}>Click to show console.log</button>

      {/* To Pass arguments */}
      <button onClick={() => triggerWithArguments("Gaurav")}>Click with arguments</button>

      {/* Pass the event object */}
      <button onClick={(e) => receiveEventObject("Gaurav", e)}>Receive Event Object</button>

      {/* Conditional Rendering */}

      {/* One way to use ternary operator */}

      {/* Another way to use && operator */}
      <br />{showProductPrice && productPrice}

      {products.map((product, index) => <Card key={index} productName={product.productName} productPrice={product.productPrice} />)}

      <input type="checkbox" onChange={(e) => setshowPrevew(e.target.checked)} checked={showPreview} />
      <hr />

      {showPreview && <Suspense fallback={<Loading />} >
        <h2>Preview</h2>
        <LazyItem itemName="Laptop" itemDescription="This works fine. " />
      </Suspense>}

      <input type="text" ref={inputRef} />
      <button onClick={handleFocus}>Focus Input</button>

      <div>
        <p>Count: {state.count}</p>
        <button onClick={() => dispatch({ type: 'increment' })}>+</button>
        <button onClick={() => dispatch({ type: 'decrement' })}>-</button>
        <button onClick={() => dispatch({ type: 'reset' })}>Reset</button>
      </div>
    </>
  )
}

export default App
