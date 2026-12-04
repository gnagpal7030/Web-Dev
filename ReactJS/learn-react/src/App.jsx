import './App.css'
import Card from './components/Card';
import Item from './components/Item';
import ChildrenProps from './components/ChildrenProps';
import { useState, Suspense, lazy } from 'react';
import Loading from './components/Loading';

function delayForDemo(promise) {
  return new Promise(resolve => {
    setTimeout(resolve, 3000);
  }).then(() => promise);
}

const LazyItem = lazy(() => delayForDemo(import('./components/Item')));

function App() {


  const products = [
    { productName: "Macbook", productPrice: "$12" },
    { productName: "Iphone", productPrice: "$15" },
    { productName: "Ipad", productPrice: "$20" },
  ];

  const [showPreview, setshowPrevew] = useState(false);

  const produdctName = "Macbook";
  const productDescription = "m4 chip"
  const myRedClass = "red-color";
  const showProductPrice = true;
  const productPrice = "$12";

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

      {products.map((product) => <Card productName={product.productName} productPrice={product.productPrice} />)}

      <input type="checkbox" onChange={(e) => setshowPrevew(e.target.checked)} checked={showPreview} />
      <hr />

      {showPreview && <Suspense fallback={<Loading />} >
        <h2>Preview</h2>
        <LazyItem itemName="Laptop" itemDescription="This works fine. " />
      </Suspense>}

    </>
  )
}

export default App
