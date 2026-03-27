import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { choice, deccrement, increment, Minus100, Plus100 } from './feature/counterSlice';

const P1 = () => {

    const dispatch = useDispatch();
    const cnt = useSelector(v => v.counter.value)

    const [a, seta] = useState(10)

    return (
        <div className='m-7'>
            <h1 className='text-3xl font-bold'>{cnt}</h1>
            <button onClick={() => {
                dispatch(increment())
            }} className='btn btn-accent'>Plus</button>
            <button onClick={() => {
                dispatch(deccrement())
            }} className='btn btn-error'>Minus</button>
            <button onClick={() => {
                dispatch(Plus100())
            }} className='btn btn-info'>+100</button>
            <button onClick={() => {
                dispatch(Minus100())
            }} className='btn btn-warning'>-100</button>
            <input type="number" onChange={(e) => {
                seta(e.target.value)
            }} />
            <button onClick={() => {
                dispatch(choice(Number(a)))
            }} className='btn btn-primary'>Choice</button>
        </div>
    );
};

export default P1;