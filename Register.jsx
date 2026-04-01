import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { useAuth } from "./AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    const form = new FormData(e.target);

    try {
      await register({
        username: form.get("username"),
        password: form.get("password"),
      });

      navigate("/activities");
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <>
      <h1>Register</h1>

      <form onSubmit={handleSubmit}>
        <label>
          Username
          <input name="username" required />
        </label>

        <label>
          Password
          <input name="password" type="password" required />
        </label>

        <button>Register</button>
      </form>

      {error && <p className="error">{error}</p>}

      <Link to="/login">Already have an account?</Link>
    </>
  );
}
