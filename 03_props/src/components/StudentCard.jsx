import React from 'react'

const StudentCard = ({name,age,course,college}) => {
    
  return (
    <>
    <div className="card">
        <h1>{name}</h1>
        <h3>{age}</h3>
        <h2>{course}</h2>
        <h2>{college}</h2>
        <button>View Profile</button>
    </div>
    </>
  )
}

export default StudentCard