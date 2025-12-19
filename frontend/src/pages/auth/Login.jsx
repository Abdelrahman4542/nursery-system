import { useState, useContext } from "react";
import { loginAdmin } from "../../services/authService";
import { AuthContext } from "../../context/AuthContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useContext(AuthContext);

  const submit = async (e) => {
    e.preventDefault();
    const res = await loginAdmin({ email, password });
    login(res.data.token);
    window.location.href = "/dashboard";
  };

  return (
    <div className="container mt-5">
      <h3>Admin Login</h3>
      <form onSubmit={submit}>
        <input className="form-control mb-2" placeholder="Email" onChange={e=>setEmail(e.target.value)} />
        <input type="password" className="form-control mb-2" placeholder="Password" onChange={e=>setPassword(e.target.value)} />
        <button className="btn btn-primary w-100">Login</button>
      </form>
    </div>
  );
};

export default Login;
