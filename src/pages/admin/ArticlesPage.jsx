import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Search, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog, AlertDialogContent, AlertDialogHeader, AlertDialogTitle,
  AlertDialogDescription, AlertDialogFooter, AlertDialogAction, AlertDialogCancel,
} from "@/components/ui/alert-dialog";
import { useAdminData } from "@/context/AdminDataContext";
import { useToast } from "@/context/ToastContext";
import { formatDate } from "@/utils/formatDate";

const STATUS_OPTIONS = ["All", "published", "draft"];

function StatusBadge({ status }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
      status === "published"
        ? "bg-green-100 text-green-700"
        : "bg-amber-100 text-amber-700"
    }`}>
      {status === "published" ? "Published" : "Draft"}
    </span>
  );
}

export default function ArticlesPage() {
  const { articles, isLoadingArticles, deleteArticle } = useAdminData();
  const { addToast } = useToast();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [deleteId, setDeleteId] = useState(null);

  // ดึง categories จากข้อมูลจริง ไม่ใช้ mock
  const categoryOptions = ["All", ...new Set(articles.map((a) => a.category))];

  const filtered = articles.filter((a) => {
    const matchSearch = a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.description.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "All" || a.status === statusFilter;
    const matchCategory = categoryFilter === "All" || a.category === categoryFilter;
    return matchSearch && matchStatus && matchCategory;
  });

  function handleDelete() {
    deleteArticle(deleteId);
    setDeleteId(null);
    addToast("Article deleted successfully.");
  }

  return (
    <div className="rounded-2xl bg-white/80 backdrop-blur-md p-6 shadow-sm">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-accent-100">Article Management</h1>
          <p className="mt-0.5 text-sm text-red-300">{articles.length} articles total</p>
        </div>
        <Button variant="accent" className="gap-2" render={<Link to="/admin/articles/create" />}>
          <Plus className="size-4" /> Create Article
        </Button>
      </div>

      {/* Filters */}
      <div className="mt-5 flex flex-wrap gap-3">
        <div className="relative min-w-[200px] flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-red-300" />
          <input
            type="text"
            placeholder="Search articles..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-10 w-full rounded-xl border border-green-200 bg-white pl-9 pr-4 text-sm text-text-200 placeholder:text-red-300 outline-none focus:ring-2 focus:ring-accent-100"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="h-10 rounded-xl border border-green-200 bg-white px-3 text-sm text-red-300 outline-none focus:ring-2 focus:ring-accent-100"
        >
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>{s === "All" ? "All Status" : s === "published" ? "Published" : "Draft"}</option>
          ))}
        </select>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="h-10 rounded-xl border border-green-200 bg-white px-3 text-sm text-red-300 outline-none focus:ring-2 focus:ring-accent-100"
        >
          {categoryOptions.map((c) => (
            <option key={c} value={c}>{c === "All" ? "All Categories" : c}</option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="mt-5 overflow-x-auto">
        {isLoadingArticles ? (
          <p className="py-10 text-center text-sm font-medium text-red-400">Loading articles...</p>
        ) : filtered.length === 0 ? (
          <p className="py-10 text-center text-sm text-red-300">No articles found.</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-green-100 text-left text-xs font-semibold text-red-300 uppercase tracking-wide">
                <th className="pb-3 pr-4">Article</th>
                <th className="pb-3 pr-4">Category</th>
                <th className="pb-3 pr-4">Status</th>
                <th className="pb-3 pr-4">Date</th>
                <th className="pb-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-green-50">
              {filtered.map((article) => (
                <tr key={article.id} className="group">
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-3">
                      {article.image ? (
                        <img src={article.image} alt="" className="size-10 rounded-lg object-cover shrink-0" />
                      ) : (
                        <div className="size-10 rounded-lg bg-green-100 shrink-0 flex items-center justify-center text-xs text-red-300">
                          No img
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="font-medium text-red-400 truncate max-w-[200px]">{article.title}</p>
                        <p className="text-xs text-red-300 truncate max-w-[200px]">{article.description}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 pr-4 text-red-300">{article.category}</td>
                  <td className="py-3 pr-4"><StatusBadge status={article.status} /></td>
                  <td className="py-3 pr-4 text-red-300 whitespace-nowrap">{formatDate(article.date)}</td>
                  <td className="py-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Link
                        to={`/admin/articles/${article.id}/edit`}
                        className="rounded-lg p-1.5 text-red-300 transition-colors hover:bg-green-100 hover:text-accent-100"
                        title="Edit"
                      >
                        <Pencil className="size-4" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => setDeleteId(article.id)}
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

      {/* Delete confirm dialog */}
      <AlertDialog open={!!deleteId} onOpenChange={(open) => !open && setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Article</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this article? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setDeleteId(null)}>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-red-400 text-white hover:bg-red-400/80">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
