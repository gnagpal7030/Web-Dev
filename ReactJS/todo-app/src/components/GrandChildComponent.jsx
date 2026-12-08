import { useContext } from "react"
import MyContext from "./MyContext";

const GrandChildComponent = ({ dataNeededByGrandChild }) => {
    const myData = useContext(MyContext);
    return (
        <>
            {/* <div>{dataNeededByGrandChild ? dataNeededByGrandChild : "No data from props"}</div> */}
            <div>{myData}</div>
        </>
    )
}

export default GrandChildComponent