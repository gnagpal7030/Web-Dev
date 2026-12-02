import image from "../assets/hero.png"

export default ({ productName = "Unknown Product" }) => {
    return (
        <>
            <b>{productName}</b>
            <img src={image} height={100} width={100} />
        </>

    )
}