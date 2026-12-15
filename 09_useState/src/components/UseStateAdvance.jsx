import React, { useState } from 'react'

import data from '../data/data.json'

const UseStateAdvance = () => {

    const user = data

    const [idx, setIdx] = useState(0)

    const currUser = user[idx] // 0 1 2 3 4

    function updateUser(){
      setIdx((prev) => (prev + 1) % user.length); // (0+1)%5 = 1, (1+1)%5 = 2, (2+1)%5 = 3, (3+1)%5 = 4, (4+1)%5 = 0
    }

  return (
    <>
      <div className="change">
        <p>Name: {currUser?.name}</p>
        <p>Age: {currUser?.age}</p>
        <p>PhoneNumber: {currUser?.phoneNumber}</p>
      </div>
      <button className="btn" onClick={updateUser}>
        update User
      </button>
    </>
  );
}

export default UseStateAdvance