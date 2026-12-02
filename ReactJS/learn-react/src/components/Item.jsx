
const Item = (props) => {
    const { itemName, itemDescription } = props; // Object destructuring

    return (
        <>
            <h1>{props.itemName}</h1>
            <p>{props.itemDescription}</p>

            <h1>{itemName}</h1>
            <p>{itemDescription}</p>
        </>
    )

}

export default Item