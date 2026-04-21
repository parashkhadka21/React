// import React from 'react'
import { useState } from "react";
function FormHandling() {
  const [name, setName] = useState("");
  const [nameError, setNameError] = useState("");
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const[file,setFile]=useState("")
  const submitForm = (e) => {
    e.preventDefault();
    if (name.length < 2) {
      setNameError("name must be greater than 2 letter");
      return;
    }

    if (email.length < 2) {
      setEmailError("name must be greater than 2 letter");
      return;
    }

    if (password.length < 8) {
      setPasswordError("name must be greater than 8 letter");
      return;
    }
    console.log(name, email, password);
    console.log(file);
    setName("");
    setEmail("");
    setPassword("");
    setFile("")
  };
  return (
    <div>
      <form
        onSubmit={(e) => {
          submitForm(e);
        }}
      >
        <div className="name">
          <label htmlFor="name">
            {" "}
            name:
            <input
              onChange={(e) => {
                setName(e.target.value);
                setNameError("");
              }}
              value={name}
              type="text"
              placeholder="Enter your name"
            />
            {nameError.length > 0 && <p>{nameError}</p>}
          </label>
        </div>
        <div className="email">
          <label htmlFor="Email">
            email:
            <input
              onChange={(e) => {
                setEmail(e.target.value);
                setEmailError("");
              }}
              value={email}
              type="email"
              placeholder="Enter your email"
            />
            {emailError.length > 0 && <p> {emailError}p</p>}
          </label>
        </div>
        <div className="password">
          <label htmlFor="password">
            password:
            <input
              onChange={(e) => {
                setPassword(e.target.value);
                setPasswordError("");
              }}
              value={password}
              type="password"
              placeholder="Enter your password"
            />
            {passwordError.length > 0 && <p> {passwordError}p</p>}
          </label>
        </div>
         <div className="file">
          <label htmlFor="file">
         Image:
            <input
              onChange={(e) => {
                setFile(e.target.files[0]);
                setFileError("");
              }}
            //   value={password}
              type="file"
            />
          </label>
        </div>
        <button>Submit</button>
      </form>
    </div>
  );
}

export default FormHandling;
