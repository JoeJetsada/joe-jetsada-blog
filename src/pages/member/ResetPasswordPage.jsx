import { useState } from "react";
import { CircleCheck, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogAction,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog";

function PasswordField({ label, id, error, ...inputProps }) {
  const [show, setShow] = useState(false);
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-medium text-text-200">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={show ? "text" : "password"}
          className={`w-full rounded-xl border px-4 py-2.5 pr-11 text-sm text-text-200 placeholder:text-red-300 outline-none transition-colors focus:ring-2 focus:ring-accent-100 ${
            error ? "border-red-400" : "border-green-200"
          }`}
          {...inputProps}
        />
        <button
          type="button"
          onClick={() => setShow((v) => !v)}
          className="absolute top-1/2 right-3 -translate-y-1/2 text-red-300 hover:text-red-400"
          aria-label={show ? "Hide password" : "Show password"}
        >
          {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
        </button>
      </div>
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}

const MOCK_CURRENT_PASSWORD = "password123";

export default function ResetPasswordPage() {
  const [form, setForm] = useState({ current: "", next: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
    if (success) setSuccess(false);
  }

  function validate() {
    const newErrors = {};
    if (!form.current) {
      newErrors.current = "Current password is required.";
    } else if (form.current !== MOCK_CURRENT_PASSWORD) {
      newErrors.current = "Current password is incorrect.";
    }
    if (!form.next) {
      newErrors.next = "New password is required.";
    } else if (form.next.length < 8) {
      newErrors.next = "Password must be at least 8 characters.";
    } else if (form.next === form.current) {
      newErrors.next = "New password must be different from current password.";
    }
    if (!form.confirm) {
      newErrors.confirm = "Please confirm your new password.";
    } else if (form.next && form.confirm !== form.next) {
      newErrors.confirm = "Passwords do not match.";
    }
    return newErrors;
  }

  // Step 1: validate → open confirm dialog
  function handleSubmit(e) {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setDialogOpen(true);
  }

  // Step 2: user confirmed → apply change
  function handleConfirm() {
    setForm({ current: "", next: "", confirm: "" });
    setDialogOpen(false);
    setSuccess(true);
  }

  return (
    <div className="rounded-2xl bg-white/80 backdrop-blur-md p-6 shadow-sm md:p-8">
      <h1 className="text-xl font-bold text-accent-100">Reset Password</h1>
      <p className="mt-1 text-sm text-red-300">
        Choose a strong password to keep your account secure
      </p>

      {success ? (
        <div className="mt-8 flex flex-col items-center gap-3 py-8 text-center">
          <CircleCheck className="size-14 text-accent-100" strokeWidth={1.5} />
          <p className="text-lg font-semibold text-red-400">Password updated!</p>
          <p className="text-sm text-red-300">
            Your password has been changed successfully.
          </p>
          <Button
            variant="accent"
            className="mt-2 px-8"
            onClick={() => setSuccess(false)}
          >
            Change again
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-4">
          <PasswordField
            label="Current Password"
            id="current"
            name="current"
            placeholder="Enter current password"
            value={form.current}
            onChange={handleChange}
            error={errors.current}
          />
          <PasswordField
            label="New Password"
            id="next"
            name="next"
            placeholder="At least 8 characters"
            value={form.next}
            onChange={handleChange}
            error={errors.next}
          />
          <PasswordField
            label="Confirm New Password"
            id="confirm"
            name="confirm"
            placeholder="Repeat new password"
            value={form.confirm}
            onChange={handleChange}
            error={errors.confirm}
          />

          <p className="text-xs text-red-300">
            Hint: mock current password is{" "}
            <span className="font-mono font-semibold">password123</span>
          </p>

          <div className="flex justify-end">
            <Button variant="accent" type="submit" className="px-8">
              Update Password
            </Button>
          </div>
        </form>
      )}

      {/* Confirmation dialog */}
      <AlertDialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Password Change</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to change your password? You will need to
              use the new password the next time you log in.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setDialogOpen(false)}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirm}>
              Yes, change it
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
