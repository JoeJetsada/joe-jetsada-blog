import { useRef, useState } from "react";
import { CircleCheck, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";

const MOCK_USER = {
  name: "Joe Jetsada",
  email: "jetsada@gmail.com",
  bio: "Rare plant enthusiast and collector.",
  joinedDate: "15 January 2024",
};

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
        } disabled:bg-green-100/50 disabled:text-red-300 disabled:cursor-not-allowed`}
        {...inputProps}
      />
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}

export default function ProfilePage() {
  const { currentUser } = useAuth();
  const user = currentUser ?? MOCK_USER;

  const fileInputRef = useRef(null);
  const [avatarUrl, setAvatarUrl] = useState(null);
  const [form, setForm] = useState({
    name: user.name ?? "",
    bio: MOCK_USER.bio,
  });
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState(false);

  function handleAvatarClick() {
    fileInputRef.current?.click();
  }

  function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setAvatarUrl(URL.createObjectURL(file));
    if (saved) setSaved(false);
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
    if (saved) setSaved(false);
  }

  function handleSubmit(e) {
    e.preventDefault();
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required.";
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setSaved(true);
  }

  return (
    <div className="rounded-2xl bg-white/80 backdrop-blur-md p-6 shadow-sm md:p-8">
      <h1 className="text-xl font-bold text-accent-100">Profile</h1>
      <p className="mt-1 text-sm text-red-300">Manage your personal information</p>

      {/* Avatar upload */}
      <div className="mt-6 flex items-center gap-5">
        <button
          type="button"
          onClick={handleAvatarClick}
          className="group relative size-20 shrink-0 overflow-hidden rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-100"
          aria-label="Change profile picture"
        >
          {avatarUrl ? (
            <img
              src={avatarUrl}
              alt="Profile"
              className="size-full object-cover"
            />
          ) : (
            <div className="flex size-full items-center justify-center rounded-full bg-accent-100 text-3xl font-bold text-white">
              {form.name.charAt(0).toUpperCase() || "?"}
            </div>
          )}
          {/* Hover overlay */}
          <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
            <Camera className="size-6 text-white" />
          </div>
        </button>

        {/* Hidden file input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />

        <div>
          <p className="text-base font-semibold text-red-400">{form.name || "—"}</p>
          <p className="text-sm text-red-300">{user.email}</p>
          <button
            type="button"
            onClick={handleAvatarClick}
            className="mt-1 text-xs font-medium text-accent-100 hover:underline"
          >
            Change photo
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-4">
        <Field
          label="Display Name"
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
          value={user.email}
          disabled
        />

        <div className="flex flex-col gap-1">
          <label htmlFor="bio" className="text-sm font-medium text-text-200">
            Bio
          </label>
          <textarea
            id="bio"
            name="bio"
            rows={3}
            placeholder="Tell us a bit about yourself..."
            value={form.bio}
            onChange={handleChange}
            className="w-full resize-none rounded-xl border border-green-200 px-4 py-2.5 text-sm text-text-200 placeholder:text-red-300 outline-none transition-colors focus:ring-2 focus:ring-accent-100"
          />
        </div>

        {saved && (
          <div className="flex items-center gap-2 rounded-xl border border-green-300/50 bg-green-100/50 px-4 py-3 text-sm text-green-700">
            <CircleCheck className="size-4 shrink-0" />
            Profile saved successfully.
          </div>
        )}

        <div className="flex justify-end">
          <Button variant="accent" type="submit" className="px-8">
            Save Changes
          </Button>
        </div>
      </form>
    </div>
  );
}
