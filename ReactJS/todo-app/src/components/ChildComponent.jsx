import GrandChildComponent from "./GrandChildComponent"

const ChildComponent = ({ dataNeededByGrandChild }) => {
    return (
        <>
            <GrandChildComponent dataNeededByGrandChild={dataNeededByGrandChild} />
        </>
    )
}

export default ChildComponent