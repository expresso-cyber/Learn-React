import React from 'react'

const Card = () => {

    const user = "Roshan"
    const age = 22

  return (
    <>
    <div className="card">
        <h1>{user}'s age is {age}</h1>
        <p>This is card component</p>
    </div>
    </>
  )
}

export default Card