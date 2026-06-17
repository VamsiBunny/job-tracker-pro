import { BriefcaseBusiness, LockKeyhole, Mail, UserRound } from "lucide-react";
import { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useToast } from "../context/ToastContext.jsx";

function validateLogin(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = "Your name is required.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Enter a valid email address.";
  }

  if (values.password.length < 6) {
    errors.password = "Password must be at least 6 characters.";
  }

  return errors;
}

export default function LoginPage() {
  const { isAuthenticated, login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [values, setValues] = useState({
    name: "",
    email: "",
    password: ""
  });
  const [errors, setErrors] = useState({});

  const redirectTo = location.state?.from?.pathname || "/dashboard";

  if (isAuthenticated) {
    return <Navigate to={redirectTo} replace />;
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateLogin(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const user = login(values);
    showToast({
      title: "Welcome back",
      message: `${user.name}, your tracker is ready.`
    });
    navigate(redirectTo, { replace: true });
  }

  return (
    <main className="login-page">
      <section className="login-panel" aria-labelledby="login-title">
        <div className="login-brand">
          <span className="login-brand-mark">
            <BriefcaseBusiness size={34} />
          </span>
          <span>Job Application Tracker Pro</span>
        </div>

        <div className="login-copy">
          <span className="eyebrow">Secure workspace</span>
          <h1 id="login-title">Sign in to manage your job search</h1>
          <p>Use any email and a 6-character password to open your local tracker session.</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <label className="form-label" htmlFor="name">
            Name
          </label>
          <div className={`login-field ${errors.name ? "is-invalid-field" : ""}`}>
            <UserRound size={18} />
            <input
              id="name"
              name="name"
              value={values.name}
              onChange={handleChange}
              placeholder="Alex Morgan"
            />
          </div>
          {errors.name && <div className="login-error">{errors.name}</div>}

          <label className="form-label" htmlFor="email">
            Email
          </label>
          <div className={`login-field ${errors.email ? "is-invalid-field" : ""}`}>
            <Mail size={18} />
            <input
              id="email"
              name="email"
              type="email"
              value={values.email}
              onChange={handleChange}
              placeholder="alex@example.com"
            />
          </div>
          {errors.email && <div className="login-error">{errors.email}</div>}

          <label className="form-label" htmlFor="password">
            Password
          </label>
          <div className={`login-field ${errors.password ? "is-invalid-field" : ""}`}>
            <LockKeyhole size={18} />
            <input
              id="password"
              name="password"
              type="password"
              value={values.password}
              onChange={handleChange}
              placeholder="Minimum 6 characters"
            />
          </div>
          {errors.password && <div className="login-error">{errors.password}</div>}

          <button className="btn btn-primary w-100" type="submit">
            Sign In
          </button>
        </form>
      </section>
    </main>
  );
}
