import { Link } from "react-router-dom";
function Logout() {
  return (
    <div className="container">
      <div className="register-box">
        <h2>Your Notes</h2>
        <p>Welcome! This page will show your saved notes.</p>
        <Link to="/">Sign out</Link>
      </div>
    </div>
  );
}
export default Logout;