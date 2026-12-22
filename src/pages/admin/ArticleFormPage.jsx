import { useRef, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { ArrowLeft, ImagePlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAdminData } from "@/context/AdminDataContext";
import { useToast } from "@/context/ToastContext";

function Field({ label, id, error, required, children }) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-medium text-text-200">
        {label}{required && <span className="ml-0.5 text-red-400">*</span>}
      </label>
      {children}
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}

const inputClass = (error) =>
  `w-full rounded-xl border px-4 py-2.5 text-sm text-text-200 placeholder:text-red-300 outline-none transition-colors focus:ring-2 focus:ring-accent-100 ${
    error ? "border-red-400" : "border-green-200"
  }`;

export default function ArticleFormPage() {
  const { id } = useParams();
  const isEdit = !!id;
  const navigate = useNavigate();
  const { articles, categories, addArticle, updateArticle } = useAdminData();
  const { addToast } = useToast();

  const existing = isEdit ? articles.find((a) => a.id === Number(id)) : null;

  const [form, setForm] = useState({
    title: existing?.title ?? "",
    category: existing?.category ?? "",
    description: existing?.description ?? "",
    content: existing?.content ?? "",
  });
  const [errors, setErrors] = useState({});
  const [imageUrl, setImageUrl] = useState(existing?.image ?? "");
  const [imageFile, setImageFile] = useState(null);
  const fileRef = useRef(null);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  }

  function handleImageChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setImageUrl(URL.createObjectURL(file));
  }

  function validate() {
    const newErrors = {};
    if (!form.title.trim()) newErrors.title = "Title is required.";
    if (!form.category) newErrors.category = "Category is required.";
    if (!form.description.trim()) newErrors.description = "Description is required.";
    if (!form.content.trim()) newErrors.content = "Content is required.";
    return newErrors;
  }

  function handleSave(status) {
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    const payload = { ...form, status, image: imageUrl };
    if (isEdit) {
      updateArticle(Number(id), payload);
      addToast(status === "published" ? "Article published!" : "Draft saved.");
    } else {
      addArticle(payload);
      addToast(status === "published" ? "Article published!" : "Saved as draft.");
    }
    navigate("/admin/articles");
  }

  return (
    <div className="rounded-2xl bg-white/80 backdrop-blur-md p-6 shadow-sm md:p-8">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Link to="/admin/articles" className="rounded-lg p-1.5 text-red-300 hover:bg-green-100 hover:text-red-400 transition-colors">
          <ArrowLeft className="size-5" />
        </Link>
        <div>
          <h1 className="text-xl font-bold text-accent-100">
            {isEdit ? "Edit Article" : "Create Article"}
          </h1>
          <p className="text-sm text-red-300">{isEdit ? "Update the article details" : "Fill in the details for your new article"}</p>
        </div>
      </div>

      <div className="flex flex-col gap-5">
        {/* Thumbnail */}
        <div className="flex flex-col gap-1">
          <span className="text-sm font-medium text-text-200">Thumbnail</span>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="group relative h-44 w-full overflow-hidden rounded-xl border-2 border-dashed border-green-200 bg-green-50/50 transition-colors hover:border-accent-100 hover:bg-green-50"
          >
            {imageUrl ? (
              <img src={imageUrl} alt="Thumbnail" className="size-full object-cover" />
            ) : (
              <div className="flex flex-col items-center justify-center gap-2 text-red-300">
                <ImagePlus className="size-8" />
                <span className="text-sm">Click to upload thumbnail</span>
              </div>
            )}
            {imageUrl && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                <span className="text-sm font-medium text-white">Change image</span>
              </div>
            )}
          </button>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
        </div>

        <Field label="Title" id="title" required error={errors.title}>
          <input id="title" name="title" type="text" placeholder="Article title" value={form.title} onChange={handleChange} className={inputClass(errors.title)} />
        </Field>

        <Field label="Category" id="category" required error={errors.category}>
          <select id="category" name="category" value={form.category} onChange={handleChange} className={inputClass(errors.category)}>
            <option value="">Select a category</option>
            {categories.map((c) => (
              <option key={c.id} value={c.name}>{c.name}</option>
            ))}
          </select>
        </Field>

        <Field label="Description" id="description" required error={errors.description}>
          <textarea id="description" name="description" rows={2} placeholder="Short description of the article" value={form.description} onChange={handleChange} className={`resize-none ${inputClass(errors.description)}`} />
        </Field>

        <Field label="Content (Markdown)" id="content" required error={errors.content}>
          <textarea id="content" name="content" rows={8} placeholder="Write your article content in Markdown..." value={form.content} onChange={handleChange} className={`resize-y font-mono text-xs ${inputClass(errors.content)}`} />
        </Field>
      </div>

      {/* Actions */}
      <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-green-100 pt-5">
        <Button variant="accent-outline" onClick={() => navigate("/admin/articles")} className="px-6">
          Cancel
        </Button>
        <Button variant="accent-outline" onClick={() => handleSave("draft")} className="px-6">
          Save as Draft
        </Button>
        <Button variant="accent" onClick={() => handleSave("published")} className="px-6">
          {isEdit ? "Save & Publish" : "Publish"}
        </Button>
      </div>
    </div>
  );
}
