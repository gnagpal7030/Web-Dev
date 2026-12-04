import ChildComponent from "./ChildComponent"

const ParentComponent = ({ dataNeededByGrandChild }) => {
    return (
        <>
            <ChildComponent dataNeededByGrandChild={dataNeededByGrandChild} />
        </>
    );
}
export default ParentComponent