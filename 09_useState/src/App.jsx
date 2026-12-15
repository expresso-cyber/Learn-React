import React, { useState } from 'react'
import Count from './components/Count';
import UseStateAdvance from './components/UseStateAdvance';
import AddNewUser from './components/AddNewUser';

const App = () => {

  // num is read only variable and use setNum method to update the variable
  // const [num, setNum] = useState(0)
  // const [username, setUsername] = useState('Rahul')

  
  // function changeNum(){
  //   setNum(num + 1);
  //   setUsername("Roshan")
  // }


  return (
    <>
    {/* <div> */}
    <AddNewUser/>
      {/* <Count /> */}
      {/* <UseStateAdvance /> */}
      {/* <UseStateAdvance/> */}
      {/* <h1>Value of a is {num}</h1>
      <h1>Username is {username}</h1>
      <h1>User is {user}</h1>
      <button onClick={changeNum}>Click</button> */}
    {/* </div> */}
    </>
  )
}

export default App