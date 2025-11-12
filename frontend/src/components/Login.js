import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [formdata, setFormdata] = useState({ email: "", password: "" });
  const [success, setSuccess] = useState("");
  const [errors, setErrors] = useState("");

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormdata((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validate = () => {
    const { email, password } = formdata;
    if (!email || !password) return "All fields are required";
    if (password.length < 5)
      return "Password must be atleast 5 characters";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors("");
    setSuccess("");

    const validationErrors = validate();
    if (validationErrors) {
      setErrors(validationErrors);
      return;
    }

    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_URL}/api/users/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formdata),
        }
      );

      const json = await response.json();
      if (!response.ok) {
        setErrors(json.message || "Please try to login with correct credentials");
        return;
      }

      if (json.success) {
        localStorage.setItem("authToken", json.token);
        console.log("Login Successful");
      }

      setErrors("");
      setFormdata({ email: "", password: "" });
      navigate("/homepage");
    } catch (error) {
      setErrors("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div
        className="card p-4 shadow-lg"
        style={{ width: "100%", maxWidth: "420px", borderRadius: "12px" }}
      >
        <h3 className="text-center mb-4">Login</h3>

        {success && (
          <div className="alert alert-success" role="alert">
            {success}
          </div>
        )}
        {errors && (
          <div className="alert alert-danger" role="alert">
            {errors}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="email" className="form-label fw-semibold">
              Email
            </label>
            <input
              type="email"
              onChange={handleChange}
              value={formdata.email}
              name="email"
              className="form-control"
              id="email"
              placeholder="example@gmail.com"
            />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label fw-semibold">
              Password
            </label>
            <input
              type="password"
              onChange={handleChange}
              value={formdata.password}
              name="password"
              className="form-control"
              id="password"
              placeholder="Enter password"
            />
          </div>

          <button type="submit" className="btn btn-primary w-100 mt-2">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
