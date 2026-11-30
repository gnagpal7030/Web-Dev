import './App.css'

function App() {

  const produdctName = "Macbook";
  const productDescription = "m4 chip"
  const myRedClass = "red-color";
  const showProductPrice = true;
  const productPrice = "$12";

  const mystyles = {
    color: "red",
    fontSize: "20px",
    backgroundColor: "lightyellow",
  };

  return (
    <>
      <h1 className={myRedClass}>Product Name : {produdctName}</h1>
      <p style={mystyles}>Product Description: {productDescription}</p>
      <b>{showProductPrice ? productPrice : "Price not available"}</b>
    </>
  )
}

export default App
