import React from 'react'

const App = () => {

  function submitHandler(e){
    e.preventDefault()
    console.log("form submitted")
  }

  return (
    <>
      <div>
        <form action="" onClick={submitHandler}>
          <input type="text" placeholder="Enter Your name..." />
          <button>Submit</button>
        </form>
      </div>
    </>
  );
}

export default App