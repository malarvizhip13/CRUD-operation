import "./Styles/Register.css";
import Login from './Login.jsx'
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "./Supabase.js";
 import { Link } from "react-router-dom";

function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    const { data, error } = await supabase.auth.signUp({
  email,
  password,
});

if (error) {
  alert(error.message);
  return;
}

await supabase.from("profiles").insert([
  {
    id: data.user.id,
    username: username,
    email: email,
  },
]);

    alert("Registration Successful");

   
    navigate("/");
  };

  return (
    <div className="container">
      <div className="register-box">
        <h2>Create Account</h2>

        <form onSubmit={handleRegister}>
          <div className="input-group">
            <label>Full Name</label>
           <input
  type="text"
  placeholder="Enter your full name"
  value={username}
  onChange={(e) => setUsername(e.target.value)}
  required
/>
          </div>

          <div className="input-group">
            <label>Email</label>
            <input
  type="email"
  placeholder="Enter your email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  required
/>
          </div>

          <div className="input-group">
            <label>Password</label>
           <input
  type="password"
  placeholder="Enter your password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  required
/>
          </div>

          <div className="input-group">
            <label>Confirm Password</label>
            <input
  type="password"
  placeholder="Confirm your password"
  value={confirmPassword}
  onChange={(e) => setConfirmPassword(e.target.value)}
  required
/>
          </div>

          <button type="submit">Register</button>

          <p className="login-text">
            Already have an account?{" "}
          <Link to="/">Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Register;