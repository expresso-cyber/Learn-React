import React, { useState } from "react";
import data from "../data/data.json";

const AddNewUser = () => {
  const [users, setUsers] = useState(data);
  const [idx, setIdx] = useState(0);

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  const currentUser = users[idx];

  function updateUser() {
    if (users.length === 0) return;
    setIdx((prev) => (prev + 1) % users.length);
  }

  function handleAddUser(e) {
    e.preventDefault();
    if (!name.trim() || !age || !phoneNumber.trim()) return;

    const newUser = {
      id: Date.now(),
      name: name.trim(),
      age: Number(age),
      phoneNumber: phoneNumber.trim(),
    };

    setUsers((prevUsers) => [...prevUsers, newUser]);
    setIdx(users.length);
    setName("");
    setAge("");
    setPhoneNumber("");
  }

  function handleDeleteUser() {
    if (users.length === 0) return;

    const updatedUsers = users.filter((_, index) => index !== idx);
    setUsers(updatedUsers);

    if (updatedUsers.length === 0) {
      setIdx(0);
    } else if (idx >= updatedUsers.length) {
      setIdx(updatedUsers.length - 1);
    }
  }

  return (
    <>
      <div className="change">
        {currentUser ? (
          <>
            <p>Name: {currentUser.name}</p>
            <p>Age: {currentUser.age}</p>
            <p>PhoneNumber: {currentUser.phoneNumber}</p>
          </>
        ) : (
          <p>No users available. Add one below!</p>
        )}
      </div>

      <button
        className="btn"
        onClick={updateUser}
        disabled={users.length === 0}
      >
        Update User
      </button>

      <button
        className="btn"
        onClick={handleDeleteUser}
        disabled={users.length === 0}
        style={{ marginLeft: "8px" }}
      >
        Delete User
      </button>

      <hr />

      <form onSubmit={handleAddUser}>
        <h3>Add New User</h3>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
        <input
          type="text"
          placeholder="Phone Number"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
        />
        <button type="submit">Add User</button>
      </form>
    </>
  );
};

export default AddNewUser;
