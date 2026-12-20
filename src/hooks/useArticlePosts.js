import { useState, useEffect, useCallback } from "react";
import axios from "axios";

const API_URL = "https://blog-post-project-api.vercel.app/posts";
const POSTS_PER_PAGE = 6;

export function useArticlePosts() {
  const [categories, setCategories] = useState(["Highlight"]);
  const [activeCategory, setActiveCategory] = useState("Highlight");
  const [keyword, setKeyword] = useState("");
  const [debouncedKeyword, setDebouncedKeyword] = useState("");
  const [posts, setPosts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    axios
      .get(API_URL, { params: { page: 1, limit: 100 } })
      .then(({ data }) => {
        const uniqueCategories = [
          ...new Set(data.posts.map((post) => post.category)),
        ].sort();
        setCategories(["Highlight", ...uniqueCategories]);
      })
      .catch(console.error);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedKeyword(keyword), 400);
    return () => clearTimeout(timer);
  }, [keyword]);

  const fetchPosts = useCallback(async (page, category, kw = "") => {
    if (page === 1) setPosts([]);
    setIsLoading(true);
    try {
      const params = { page, limit: POSTS_PER_PAGE };
      if (category !== "Highlight") params.category = category;
      if (kw.trim()) params.keyword = kw.trim();
      const { data } = await axios.get(API_URL, { params });

      setPosts((prev) =>
        page === 1 ? data.posts : [...prev, ...data.posts]
      );
      setCurrentPage(page);
      setHasMore(page < data.totalPages);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPosts(1, activeCategory, debouncedKeyword);
  }, [activeCategory, debouncedKeyword, fetchPosts]);

  const loadMorePosts = useCallback(() => {
    fetchPosts(currentPage + 1, activeCategory, debouncedKeyword);
  }, [fetchPosts, currentPage, activeCategory, debouncedKeyword]);

  return {
    categories,
    activeCategory,
    setActiveCategory,
    keyword,
    setKeyword,
    posts,
    isLoading,
    hasMore,
    loadMorePosts,
  };
}
