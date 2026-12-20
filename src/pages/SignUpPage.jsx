import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CircleCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate({ name, email, password, confirmPassword }) {
  const errors = {};
  if (!name.trim()) errors.name = "Name is required.";
  if (!email.trim()) {
    errors.email = "Email is required.";
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!password) {
    errors.password = "Password is required.";
  } else if (password.length < 8) {
    errors.password = "Password must be at least 8 characters.";
  }
  if (!confirmPassword) {
    errors.confirmPassword = "Please confirm your password.";
  } else if (password !== confirmPassword) {
    errors.confirmPassword = "Passwords do not match.";
  }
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

export default function SignUpPage() {
  const { register, login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    try {
      register({ name: form.name, email: form.email, password: form.password });
      setSuccess(true);
    } catch (err) {
      setErrors({ email: err.message });
    }
  }

  function handleContinue() {
    login({ email: form.email, password: form.password });
    navigate("/");
  }

  if (success) {
    return (
      <div className="flex min-h-[80vh] items-center justify-center px-4 py-10">
        <div className="w-full max-w-md rounded-2xl bg-white/80 backdrop-blur-md p-8 shadow-sm text-center">
          <div className="mb-4 flex justify-center">
            <CircleCheck className="size-16 text-green-300" />
          </div>
          <h1 className="text-2xl font-bold text-accent-100">You&apos;re all set!</h1>
          <p className="mt-2 text-sm text-red-300">
            Your account has been created successfully.
          </p>
          <Button
            variant="accent"
            size="lg"
            className="mt-8 w-full"
            onClick={handleContinue}
          >
            Continue
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-2xl bg-white/80 backdrop-blur-md p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-accent-100">Create an account</h1>
        <p className="mt-1 text-sm text-red-300">
          Already have an account?{" "}
          <Link to="/login" className="font-medium text-accent-100 hover:underline">
            Log in
          </Link>
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-4">
          <Field
            label="Name"
            id="name"
            name="name"
            type="text"
            placeholder="Your name"
            value={form.name}
            onChange={handleChange}
            error={errors.name}
          />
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
            placeholder="At least 8 characters"
            value={form.password}
            onChange={handleChange}
            error={errors.password}
          />
          <Field
            label="Confirm password"
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            placeholder="Re-enter your password"
            value={form.confirmPassword}
            onChange={handleChange}
            error={errors.confirmPassword}
          />

          <Button variant="accent" size="lg" type="submit" className="mt-2 w-full">
            Sign up
          </Button>
        </form>
      </div>
    </div>
  );
}
