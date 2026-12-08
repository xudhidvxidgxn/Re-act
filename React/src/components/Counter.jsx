import { useState, useEffect } from "react";

export default function Counter({id}) {
    useEffect(() => {
        console.log('Counter.jsx render')
    })

    const [count, setCount] = useState(0)
    const [number, setInputNumber] = useState(0)

    return (
        <div>
            <p>{id}</p>
            <p>숫자: {count}</p>
            <input type="number" value={number} onChange={(e) => setInputNumber(Number(e.target.value))}/>
            <button onClick={() => setCount(count + 1)}>+1</button>
            <button onClick={() => setCount(count - 1)}>-1</button>
            <button onClick={() => setCount(count * 2)}>x2</button>
            <button onClick={() => setCount(0)}>0으로 만들기</button>
            <button onClick={() => setCount(count + number)}>{number}만큼 더하기</button>
        </div>
    )
}
