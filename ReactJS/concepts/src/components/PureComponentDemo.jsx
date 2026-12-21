import React, { useState, useCallback } from "react";

const CartCount = React.memo(function CartCount({ count, onReset }) {
    console.log("CartCount rendered");
    return (
        <div>
            <p>Items: {count}</p>
            <button onClick={onReset}>Reset</button>
        </div>
    );
});

export default function PureComponentDemo() {
    const [count, setCount] = useState(0);
    const [note, setNote] = useState("");

    const handleReset = useCallback(() => setCount(0), []);

    return (
        <div>
            <input
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Type note (won't re-render CartCount)"
            />
            <button onClick={() => setCount((c) => c + 1)}>Add</button>
            <CartCount count={count} onReset={handleReset} />
        </div>
    );
}