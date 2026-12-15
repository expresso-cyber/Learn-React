import React, { useState } from 'react'

const Count = () => {

    const [num,setNum] = useState(0);
    const [n,setN] = useState(1)
    const [input, setInput] = useState('')

    function increaseNum(){
        setNum((prev) => prev+1)
    }

    function decreaseNum(){
        if(num<1){
            setNum(0)
            return;
        }
        setNum((prev) => prev - 1);
    }

    function JumpBtn(){
        setNum((prev) => prev + 5);
    }

    function resetBtn(){
        setNum(0)
        setN(1)
    }

    function table() {
      const base = Number(input);
      if (!base || n > 10) return;

      setNum(base * n);
      setN((prev) => prev + 1);
    }

  return (
    <>
    <div>
        <div className='count'>Count: {num}</div>
        <label htmlFor="number">Enter Number: </label>
        <input onChange={(e) => {
            setInput(e.target.value)
            setN(1)
        }} type="text" id='number' value={input} className='inp' placeholder='enter table number'/>
        <div className='btns'>
        <button onClick={increaseNum} className='btn'>Increase</button>
        <button onClick={decreaseNum} className='btn'>Decrease</button>
        <button onClick={JumpBtn} className='btn'>Jump By 5</button>
        <button onClick={resetBtn} className='btn'>Reset</button>
        <button onClick={table} className='btn'>Table</button>


        </div>
    </div>
    </>
  )
}

export default Count