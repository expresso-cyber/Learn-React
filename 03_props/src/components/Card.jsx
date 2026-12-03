import React from 'react'

const Card = ({user, age}) => {
  return (
    <>
    <div className="card">
      <img className='img' src="https://plus.unsplash.com/premium_photo-1792016752399-247e943ed005?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="" />
      <h1>{user}'s age is {age}</h1>
      <p>Lorem ipsum dolor sit amet.</p>
      <button className='btn'>View Profile</button>
    </div>
    </>
  )
}

export default Card