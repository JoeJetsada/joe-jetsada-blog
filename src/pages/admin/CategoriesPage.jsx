import { useState } from "react";
import { Plus, Search, Pencil, Trash2, X, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog, AlertDialogContent, AlertDialogHeader, AlertDialogTitle,
  AlertDialogDescription, AlertDialogFooter, AlertDialogAction, AlertDialogCancel,
} from "@/components/ui/alert-dialog";
import { useAdminData } from "@/context/AdminDataContext";
import { useToast } from "@/context/ToastContext";

function CategoryModal({ initial, onSave, onClose }) {
  const [form, setForm] = useState({ name: initial?.name ?? "", description: initial?.description ?? "" });
  const [errors, setErrors] = useState({});

  function handleSubmit(e) {
    e.preventDefault();
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required.";
    if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return; }
    onSave(form);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-bold text-accent-100">{initial ? "Edit Category" : "Create Category"}</h2>
          <button type="button" onClick={onClose} className="text-red-300 hover:text-red-400"><X className="size-5" /></button>
        </div>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-text-200">Name <span className="text-red-400">*</span></label>
            <input
              type="text" placeholder="Category name" value={form.name}
              onChange={(e) => { setForm((p) => ({ ...p, name: e.target.value })); if (errors.name) setErrors({}); }}
              className={`w-full rounded-xl border px-4 py-2.5 text-sm text-text-200 placeholder:text-red-300 outline-none focus:ring-2 focus:ring-accent-100 ${errors.name ? "border-red-400" : "border-green-200"}`}
            />
            {errors.name && <p className="text-xs text-red-400">{errors.name}</p>}
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-text-200">Description</label>
            <textarea
              rows={2} placeholder="Brief description..." value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              className="w-full resize-none rounded-xl border border-green-200 px-4 py-2.5 text-sm text-text-200 placeholder:text-red-300 outline-none focus:ring-2 focus:ring-accent-100"
            />
          </div>
          <div className="flex justify-end gap-3 pt-1">
            <Button type="button" variant="accent-outline" onClick={onClose} className="px-5">Cancel</Button>
            <Button type="submit" variant="accent" className="px-5">{initial ? "Save Changes" : "Create"}</Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function CategoriesPage() {
  const { categories, addCategory, updateCategory, deleteCategory } = useAdminData();
  const { addToast } = useToast();

  const [search, setSearch] = useState("");
  const [modalData, setModalData] = useState(null); // null = closed, {} = create, {id,...} = edit
  const [deleteId, setDeleteId] = useState(null);

  const filtered = categories.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.description.toLowerCase().includes(search.toLowerCase())
  );

  function handleSave(form) {
    if (modalData?.id) {
      updateCategory(modalData.id, form);
      addToast("Category updated.");
    } else {
      addCategory(form);
      addToast("Category created successfully.");
    }
    setModalData(null);
  }

  function handleDelete() {
    deleteCategory(deleteId);
    setDeleteId(null);
    addToast("Category deleted.");
  }

  return (
    <div className="rounded-2xl bg-white/80 backdrop-blur-md p-6 shadow-sm">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-accent-100">Category Management</h1>
          <p className="mt-0.5 text-sm text-red-300">{categories.length} categories total</p>
        </div>
        <Button variant="accent" className="gap-2" onClick={() => setModalData({})}>
          <Plus className="size-4" /> Create Category
        </Button>
      </div>

      {/* Search */}
      <div className="relative mt-5 max-w-sm">
        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-red-300" />
        <input
          type="text" placeholder="Search categories..."
          value={search} onChange={(e) => setSearch(e.target.value)}
          className="h-10 w-full rounded-xl border border-green-200 bg-white pl-9 pr-4 text-sm text-text-200 placeholder:text-red-300 outline-none focus:ring-2 focus:ring-accent-100"
        />
      </div>

      {/* Table */}
      <div className="mt-5 overflow-x-auto">
        {filtered.length === 0 ? (
          <p className="py-10 text-center text-sm text-red-300">No categories found.</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-green-100 text-left text-xs font-semibold text-red-300 uppercase tracking-wide">
                <th className="pb-3 pr-4">Name</th>
                <th className="pb-3 pr-4">Description</th>
                <th className="pb-3 pr-4 text-center">Articles</th>
                <th className="pb-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-green-50">
              {filtered.map((cat) => (
                <tr key={cat.id}>
                  <td className="py-3 pr-4 font-medium text-red-400">{cat.name}</td>
                  <td className="py-3 pr-4 text-red-300 max-w-[220px] truncate">{cat.description || "—"}</td>
                  <td className="py-3 pr-4 text-center text-red-300">{cat.articleCount}</td>
                  <td className="py-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        type="button"
                        onClick={() => setModalData(cat)}
                        className="rounded-lg p-1.5 text-red-300 transition-colors hover:bg-green-100 hover:text-accent-100"
                        title="Edit"
                      >
                        <Pencil className="size-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteId(cat.id)}
                        className="rounded-lg p-1.5 text-red-300 transition-colors hover:bg-red-50 hover:text-red-400"
                        title="Delete"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Category modal */}
      {modalData !== null && (
        <CategoryModal
          initial={modalData?.id ? modalData : null}
          onSave={handleSave}
          onClose={() => setModalData(null)}
        />
      )}

      {/* Delete confirm */}
      <AlertDialog open={!!deleteId} onOpenChange={(open) => !open && setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Category</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this category? Articles in this category will not be deleted.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setDeleteId(null)}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-red-400 text-white hover:bg-red-400/80">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
