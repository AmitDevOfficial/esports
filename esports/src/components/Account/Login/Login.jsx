import { useState, useContext } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../../../Context/AuthContext";
import "../Login/Login.scss";
import bgbanner from "../../../assets/account-banner.webp";

export default function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");

  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const validate = () => {
    let newErrors = {};

    // Email Validation
    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(form.email)
    ) {
      newErrors.email = "Invalid email address";
    }

    // Password Validation
    if (!form.password) {
      newErrors.password = "Password is required";
    } else if (form.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      setApiError("");

     const res = await axios.post("http://localhost:5000/api/auth/login", form);

localStorage.setItem("token", res.data.token);
localStorage.setItem(
  "user",
  JSON.stringify({
    _id: res.data.user._id,
    name: res.data.user.name,
    email: res.data.user.email,
    role: res.data.user.role,
  })
);
navigate("/dashboard");

      login(res.data.token);
      navigate("/dashboard");
    } catch (err) {
      setApiError(
        err.response?.data?.message || "Login failed. Please try again."
      );
    }
  };

  return (
    <div className="container">
      <div className="main-login my-5 p-5">
        <div className="banner-login rounded-4">
          <img src={bgbanner} alt="Logo" className="rounded-4" />
        </div>

        <form
          onSubmit={handleSubmit}
          className="d-flex flex-column p-5 text-center rounded-4"
        >
          <h1 className="heading">Login</h1>

          {apiError && (
            <p className="text-danger mb-2">{apiError}</p>
          )}

          <input
            className="p-2 rounded-2"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />
          {errors.email && (
            <small className="text-danger text-start">
              {errors.email}
            </small>
          )}

          <input
            className="p-2 rounded-2 mt-3"
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />
          {errors.password && (
            <small className="text-danger text-start">
              {errors.password}
            </small>
          )}

          <button
            className="login-btn p-2 rounded-2 bg-black text-white border-0 mt-3"
            type="submit"
          >
            Login
          </button>

          <Link
            to="/signup"
            className="primary-button py-2 px-4 nav-link"
          >
            Sign Up
          </Link>
        </form>
      </div>
    </div>
  );
}