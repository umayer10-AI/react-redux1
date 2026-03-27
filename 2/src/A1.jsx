import React, { useState } from 'react';
import { useDispatch, useSelector } from "react-redux";
import { act, decrement, increment, minus5, plus5 } from './feature/counterSlice';

const A1 = () => {

    const dispatch = useDispatch()
    const cnt = useSelector(v => v.counter.value)

    const [c, setC] = useState(5)

    return (
        <div>
            <h1 className='text-3xl font-bold'>{cnt}</h1>
            <button onClick={() => {
                dispatch(increment())
            }} className='btn btn-accent'>Plus</button>
            <button onClick={() => {
                dispatch(decrement())
            }} className='btn btn-error'>Minus</button>
            <button onClick={() => {
                dispatch(plus5())
            }} className='btn btn-info'>Plus500</button>
            <button onClick={() => {
                dispatch(minus5())
            }} className='btn btn-warning'>Minus500</button>
            <input type="number" value={c} onChange={(e) => {
                setC(e.target.value)
            }}/>
            <button onClick={() => {
                dispatch(act(Number(c)))
            }} className='btn btn-warning'>Choice</button>
        </div>
    );
};

export default A1;