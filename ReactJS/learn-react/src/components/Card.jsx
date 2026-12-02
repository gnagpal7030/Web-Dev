import Image from "./Image"
export default ({ productName, productPrice = "Unkown Price" }) => { // this is prop destructuring - limit the props we are recei
    return (
        <>
            <h1>Card Title</h1>
            {/* <h2>Product Name {productName}</h2> */}
            <Image productName={productName} />
            <p>Card Description</p>
            <p>Card Footer</p>
            <p>Product Price: {productPrice}</p>
        </>
    )
}
