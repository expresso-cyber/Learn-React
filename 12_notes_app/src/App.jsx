import React, { useState } from "react";
import noteBg from './assets/images1.png'

const App = () => {

  const [content, setContent] = useState('')
  const [content2, setContent2] = useState('')

  const submitHandler = (e) => {
    console.log('form submitted', e)
    e.preventDefault()
    setContent("");
    setContent2("");
  }
  return (
    <>
      <div className="h-screen">
        <form
          onSubmit={submitHandler}
          action=""
          className="flex justify-between gap-4 border-2 p-10 flex-col"
        >
            <input
              type="text"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Enter Notes Heading"
              className="px-5 py-2 border-gray-400 border-2 border-b-violet-400 outline-0 hover:border-b-violet-800 rounded-lg"
            />
            <textarea
              type="text"
              value={content2}
              onChange={(e) => setContent2(e.target.value)}
              placeholder="Write Details"
              className="px-5 py-2 flex justify-self-start bg-red-50 h-20 border-gray-400 border-2 border-b-violet-400 outline-0 hover:border-b-violet-800 rounded-lg resize-none"
            />
            <button className="border border-gray-500 px-10 py-2  rounded-br-4xl rounded-tl-4xl rounded-bl-2xl rounded-tr-2xl transition-colors duration-300 hover:bg-purple-500 hover:text-white cursor-pointer font-bold">
              Add Notes
            </button>
        </form>
      </div>
    </>
  );
};

export default App;
