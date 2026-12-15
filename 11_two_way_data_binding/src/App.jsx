import React, { useState } from 'react'

const App = () => {

  const [title, setTitle] = useState('')

  function submitHandler(e){
    e.preventDefault()
    console.log('Form submitted by: ', title)
    setTitle('')
  }

  const changeTitle = (e) => {
    setTitle(e.target.value);
  }

  return (
    <>
      <div>
        <form onSubmit={submitHandler}>
          <input
            type="text"
            value={title}
            // defaultValue={title}
            onChange={changeTitle}
            placeholder="Enter Your name..."
          />
          <button type='submit'>Submit</button>
        </form>
      </div>
    </>
  );
}

export default App