import { useState } from "react";
import axios from "axios";
import bgbanner from "../../../assets/account-banner.webp";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    username: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
    avatar: null,
    terms: false,
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    let newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Full Name is required";
    }

    if (!form.username.trim()) {
      newErrors.username = "Username is required";
    }

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(form.email)
    ) {
      newErrors.email = "Invalid email address";
    }

    if (!form.mobile.trim()) {
      newErrors.mobile = "Mobile number is required";
    } else if (!/^[0-9]{10}$/.test(form.mobile)) {
      newErrors.mobile = "Mobile number must be 10 digits";
    }

    if (!form.password) {
      newErrors.password = "Password is required";
    } else if (form.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (!form.confirmPassword) {
      newErrors.confirmPassword = "Confirm Password is required";
    } else if (form.password !== form.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    if (!form.avatar) {
      newErrors.avatar = "Profile photo is required";
    }

    if (!form.terms) {
      newErrors.terms = "You must accept Terms & Conditions";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      const formData = new FormData();

      formData.append("name", form.name);
      formData.append("username", form.username);
      formData.append("email", form.email);
      formData.append("mobile", form.mobile);
      formData.append("password", form.password);
      formData.append("avatar", form.avatar);

      await axios.post(
        "http://api.indiesports.com/api/auth/register",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("Registered Successfully");
    } catch (err) {
      console.error(err);
      alert("Registration Failed");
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
          <h2 className="heading">Register</h2>

          <input
            className="p-2 rounded-2"
            placeholder="Full Name"
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />
          {errors.name && (
            <small className="text-danger">{errors.name}</small>
          )}

          <input
            className="p-2 rounded-2"
            placeholder="Username"
            onChange={(e) =>
              setForm({ ...form, username: e.target.value })
            }
          />
          {errors.username && (
            <small className="text-danger">{errors.username}</small>
          )}

          <input
            className="p-2 rounded-2"
            placeholder="Email"
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />
          {errors.email && (
            <small className="text-danger">{errors.email}</small>
          )}

          <input
            className="p-2 rounded-2"
            placeholder="Mobile Number"
            onChange={(e) =>
              setForm({ ...form, mobile: e.target.value })
            }
          />
          {errors.mobile && (
            <small className="text-danger">{errors.mobile}</small>
          )}

          <input
            className="p-2 rounded-2"
            type="password"
            placeholder="Password"
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />
          {errors.password && (
            <small className="text-danger">{errors.password}</small>
          )}

          <input
            className="p-2 rounded-2"
            type="password"
            placeholder="Confirm Password"
            onChange={(e) =>
              setForm({
                ...form,
                confirmPassword: e.target.value,
              })
            }
          />
          {errors.confirmPassword && (
            <small className="text-danger">
              {errors.confirmPassword}
            </small>
          )}

          <input
            className="p-2 rounded-2"
            type="file"
            accept="image/*"
            onChange={(e) =>
              setForm({
                ...form,
                avatar: e.target.files[0],
              })
            }
          />
          {errors.avatar && (
            <small className="text-danger">{errors.avatar}</small>
          )}

          <div className="form-check text-start mt-3">
            <input
              type="checkbox"
              className="form-check-input"
              checked={form.terms}
              onChange={(e) =>
                setForm({
                  ...form,
                  terms: e.target.checked,
                })
              }
            />

            <label className="form-check-label">
              I agree to Terms & Conditions
            </label>
          </div>

          {errors.terms && (
            <small className="text-danger">{errors.terms}</small>
          )}

          <button
            className="primary-button py-2 px-4 nav-link mt-3"
            type="submit"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
}