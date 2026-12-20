import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate({ email, password }) {
  const errors = {};
  if (!email.trim()) {
    errors.email = "Email is required.";
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!password) errors.password = "Password is required.";
  return errors;
}

function Field({ label, id, error, ...inputProps }) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-medium text-text-200">
        {label}
      </label>
      <input
        id={id}
        className={`w-full rounded-xl border px-4 py-2.5 text-sm text-text-200 placeholder:text-red-300 outline-none transition-colors focus:ring-2 focus:ring-accent-100 ${
          error ? "border-red-400" : "border-green-200"
        }`}
        {...inputProps}
      />
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name] || errors.general) {
      setErrors((prev) => ({ ...prev, [name]: "", general: "" }));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    try {
      login({ email: form.email, password: form.password });
      navigate("/");
    } catch (err) {
      setErrors({ general: err.message });
    }
  }

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-2xl bg-white/80 backdrop-blur-md p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-accent-100">Welcome back</h1>
        <p className="mt-1 text-sm text-red-300">
          Don&apos;t have an account?{" "}
          <Link to="/signup" className="font-medium text-accent-100 hover:underline">
            Sign up
          </Link>
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-4">
          {errors.general && (
            <div className="rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-3 text-sm text-red-400">
              {errors.general}
            </div>
          )}

          <Field
            label="Email"
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={handleChange}
            error={errors.email}
          />
          <Field
            label="Password"
            id="password"
            name="password"
            type="password"
            placeholder="Your password"
            value={form.password}
            onChange={handleChange}
            error={errors.password}
          />

          <Button variant="accent" size="lg" type="submit" className="mt-2 w-full">
            Log in
          </Button>
        </form>
      </div>
    </div>
  );
}
