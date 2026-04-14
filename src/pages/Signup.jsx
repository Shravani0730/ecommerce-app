import { useState } from "react";

const Signup = () => {
  const [user, setUser] = useState({
    username: "",
    password: ""
  });

  const handleSignup = () => {
    localStorage.setItem("user", JSON.stringify(user));
    alert("Signup Successful");
  };

  return (
    <div>
      <h2>Signup</h2>

      <input
        type="text"
        placeholder="Username"
        onChange={(e) => setUser({ ...user, username: e.target.value })}
      />
      <br /><br />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setUser({ ...user, password: e.target.value })}
      />
      <br /><br />

      <button onClick={handleSignup}>Signup</button>
    </div>
  );
};

export default Signup;