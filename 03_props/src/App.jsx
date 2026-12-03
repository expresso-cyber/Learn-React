import React from 'react'
import Card from './components/Card'
import StudentCard from './components/StudentCard'

const App = () => {
  const data = {
    user1: {name: "Rehan", age: 23},
    user2: {name: "Roshan", age: 22}
  }

  const data1 = [
    {name: "Aarav Sharma", age:21, course: "B.Sc. Computer Science", college: "VIVA COLLEGE"},
    {name: "Priya Patel", age:22, course: "B.COM", college: "Mumbai University"},
    {name: "Rahul Varma", age:21, course: "B.Sc. IT", college: "Thakur College"},
  ]
  return (
    <>
    <div className="parent">
      <StudentCard {...data1[0]}/>
      <StudentCard {...data1[1]}/>
      <StudentCard {...data1[2]}/>
    </div>
    {/* <div className="parent">
      <Card user={data.user1.name} age={data.user1.age} />
      <Card user={data.user2.name} age={data.user2.age} />
    </div> */}
    </>
  )
}

export default App