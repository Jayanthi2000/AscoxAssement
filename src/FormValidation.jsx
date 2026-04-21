import React, { useState } from "react";
import "./FormValidation.css";

function FormValidation() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  
  const validate = () => {
    let err = {};

    if (!name.trim()) err.name = "Name is required";

    if (!email) {
      err.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      err.email = "Invalid email format";
    }

    if (!password) {
      err.password = "Password is required";
    } else if (password.length < 6) {
      err.password = "Minimum 6 characters required";
    }

    return err;
  };

  // Submit function
  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSuccess("🎉 Registration Successful!");

      setName("");
      setEmail("");
      setPassword("");

      // auto hide success
      setTimeout(() => {
        setSuccess("");
      }, 3000);
    } else {
      setSuccess("");
    }
  };

  // Error summary
  const getErrorFields = () => {
    return Object.keys(errors)
      .map((field) => field.charAt(0).toUpperCase() + field.slice(1))
      .join(", ");
  };

  return (
    <div className="container">
      <form className="form-card" onSubmit={handleSubmit}>
        <h2>Register</h2>

        {/* Error Summary */}
        {Object.keys(errors).length > 0 && (
          <div className="error-summary">
            ⚠️ Fix: {getErrorFields()}
          </div>
        )}

        {/* Name */}
        <div className="input-group">
          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setSuccess("");
            }}
            placeholder="Enter Name"
            className={errors.name ? "error-input" : ""}
          />
          {errors.name && <span className="error">{errors.name}</span>}
        </div>

        {/* Email */}
        <div className="input-group">
          <input
            type="text"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setSuccess("");
            }}
            placeholder="Enter Email"
            className={errors.email ? "error-input" : ""}
          />
          {errors.email && <span className="error">{errors.email}</span>}
        </div>

        {/* Password */}
        <div className="input-group">
          <input
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setSuccess("");
            }}
            placeholder="Enter Password"
            className={errors.password ? "error-input" : ""}
          />
          {errors.password && (
            <span className="error">{errors.password}</span>
          )}
        </div>

        {/* IMPORTANT: No disabled button */}
        <button type="submit">Submit</button>

        {/* Success */}
        {success && <p className="success">{success}</p>}
      </form>
    </div>
  );
}

export default FormValidation;