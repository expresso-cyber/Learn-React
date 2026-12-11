import React, { useState } from "react";

const ChangeText = () => {
  const [text, setText] = useState("");

  const setUserInput = (e) => {
    setText(e.target.value);
  };

  const clearInput = (e) => {
    setText("");
  };

  return (
    <>
      <input
        onChange={setUserInput}
        value={text}
        type="text"
        placeholder="name...."
      />
      <h1>You Typed: {text}</h1>
      <button onClick={clearInput}>Clear Input</button>
    </>
  );
};

export default ChangeText;
