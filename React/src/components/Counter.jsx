import { useState } from "react";

export default function Counter() {
    const [count, setCount] = useState(0)

    
    return (
        <div>
            <p>숫자: {count}</p>
            <button onClick={() => setCount(count + 1)}>+1</button>
        </div>
    )
}
