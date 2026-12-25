import React, { useEffect } from 'react'
import {Routes } from 'react-router-dom'

const App = () => {
  // save key-value pairs to localStorage (overwrites the value if the key already exists)
  localStorage.setItem("user", "Roshan Rai");
  localStorage.setItem("user2", "Roshan Rai");

  // get the value for the 'user' key from localStorage (returns null if not found)
  const user = localStorage.getItem("user");

  // get the key name at index 0 (key order is not guaranteed; returns null if out of range)
  const key = localStorage.key(0);

  // remove the 'user' key and its value from localStorage
  localStorage.removeItem("user");

  // clear all key-value pairs stored in localStorage for the current origin
  localStorage.clear();


  const username = {
    username: "Rahul",
    age:22,
    city:'Mumbai',
    address:{
      add1: "xyz"
    }
  }

  localStorage.setItem('username',JSON.stringify(username))
  
  let obj = structuredClone(username)
  obj.username = "Roshan"
  obj.address.add1 = "abc"

  console.log(username)
  console.log(obj)

  let settledItem = JSON.parse(localStorage.getItem("username"))
  console.log(settledItem);
  
  return <div>App</div>;
};

export default App