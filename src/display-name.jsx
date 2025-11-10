import React, { useState } from "react";
import "./displayNameStyles.css";

const DisplayName = () => {
  let [firstName, setFirstName] = useState("");
  let [lastName, setLastName] = useState("");
  let [submit, setSubmitted] = useState(false);

  const handleFirstName = (e) => {
    setFirstName(e.target.value);
  };

  const handleLastName = (e) => {
    setLastName(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <h1>Full Name Display</h1>
      <form onSubmit={handleSubmit} className="container">
        <label>
          First Name:{" "}
          <input
            type="text"
            name="firstName"
            value={firstName}
            onChange={handleFirstName}
            required
          />
        </label>
        <label>
          Last Name:{" "}
          <input
            type="text"
            name="lastName"
            value={lastName}
            onChange={handleLastName}
            required
          />
        </label>
        <button type="submit">Submit</button>
      </form>

      {submit && (
        <p>
          Full Name: {firstName} {lastName}
        </p>
      )}
    </>
  );
};

export default DisplayName;
