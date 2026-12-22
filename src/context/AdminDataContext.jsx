import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const AdminDataContext = createContext(null);
const API_URL = "https://blog-post-project-api.vercel.app/posts";

const MOCK_CATEGORIES = [
  { id: 1, name: "Monstera", description: "All Monstera varieties including rare variegated forms", articleCount: 1 },
  { id: 2, name: "Philodendron", description: "Philodendron species and hybrids", articleCount: 1 },
  { id: 3, name: "Tips", description: "Care guides and practical tips for plant collectors", articleCount: 2 },
  { id: 4, name: "Hoya", description: "Hoya wax plants and their care", articleCount: 1 },
  { id: 5, name: "Highlight", description: "Featured and curated articles", articleCount: 0 },
];

export function AdminDataProvider({ children }) {
  const [articles, setArticles] = useState([]);
  const [isLoadingArticles, setIsLoadingArticles] = useState(true);
  const [categories, setCategories] = useState(MOCK_CATEGORIES);

  // ดึงบทความจาก API (เหมือน useArticlePosts แต่โหลดทั้งหมด)
  useEffect(() => {
    setIsLoadingArticles(true);
    axios
      .get(API_URL, { params: { page: 1, limit: 100 } })
      .then(({ data }) => {
        // API ไม่มี status field → default เป็น published ทั้งหมด
        const mapped = data.posts.map((p) => ({ ...p, status: "published" }));
        setArticles(mapped);
      })
      .catch(console.error)
      .finally(() => setIsLoadingArticles(false));
  }, []);

  function addArticle(article) {
    const newArticle = { ...article, id: Date.now(), author: "Joe Jetsada", date: new Date().toISOString().slice(0, 10) };
    setArticles((prev) => [newArticle, ...prev]);
    return newArticle;
  }

  function updateArticle(id, updates) {
    setArticles((prev) => prev.map((a) => (a.id === id ? { ...a, ...updates } : a)));
  }

  function deleteArticle(id) {
    setArticles((prev) => prev.filter((a) => a.id !== id));
  }

  function addCategory(category) {
    const newCat = { ...category, id: Date.now(), articleCount: 0 };
    setCategories((prev) => [...prev, newCat]);
    return newCat;
  }

  function updateCategory(id, updates) {
    setCategories((prev) => prev.map((c) => (c.id === id ? { ...c, ...updates } : c)));
  }

  function deleteCategory(id) {
    setCategories((prev) => prev.filter((c) => c.id !== id));
  }

  return (
    <AdminDataContext.Provider value={{ articles, isLoadingArticles, categories, addArticle, updateArticle, deleteArticle, addCategory, updateCategory, deleteCategory }}>
      {children}
    </AdminDataContext.Provider>
  );
}

export function useAdminData() {
  return useContext(AdminDataContext);
}
