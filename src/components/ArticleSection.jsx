import { useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import BlogCard from "@/components/BlogCard";
import { blogPosts } from "@/data/blogPosts";

export default function ArticleSection() {
  const CATEGORIES = [ "Rare flower","Rare Foliage", "Succulent","Exotic Species","Variegated"];
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0]);

  return (
    <section className="mx-auto w-full max-w-7xl pt-5 pb-10 md:px-12 md:pb-16 lg:px-[72px] backdrop-blur-md bg-white/50 rounded-t-xl">
      <h2 className="mb-4 px-4 text-2xl font-semibold text-red-400 md:mb-8 md:px-0 ">
        Latest articles
      </h2>

      <div className="flex flex-col gap-4 bg-green-200 px-4 py-4 md:flex-row-reverse md:items-center md:justify-between md:rounded-2xl md:px-6">
        {/* Search */}
        <div className="relative w-full md:max-w-[360px]">
          <Input
            type="text"
            placeholder="Search"
            aria-label="Search articles"
            className="h-12 rounded-lg border-green-300 bg-white pr-12 pl-4 text-base text-red-300 placeholder:text-red-200/80 focus-visible:ring-green-200/50 md:text-base"
          />
          <Search
            className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-accent-100"
            aria-hidden="true"
          />
        </div>

        {/* Mobile: Category dropdown */}
        <div className="flex flex-col gap-1 md:hidden">
          <label htmlFor="category" className="text-base font-medium text-red-400">
            Category
          </label>
          <div className="relative">
            <select
              id="category"
              value={activeCategory}
              onChange={(e) => setActiveCategory(e.target.value)}
              className="h-12 w-full appearance-none rounded-lg border border-green-200 bg-white pr-12 pl-4 text-base font-medium text-red-200 outline-none focus-visible:ring-3 focus-visible:ring-green-200"
            >
              {CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-accent-100"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Desktop: Category tabs */}
        <div className="hidden items-center gap-2 md:flex" role="tablist">
          {CATEGORIES.map((category) => {
            const isActive = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`rounded-lg px-5 py-3 text-base font-medium transition-colors ${
                  isActive
                    ? "bg-accent-100 text-text-300"
                    : "text-red-300 hover:bg-red-200/50"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Article Grid */}
      <div className="mt-6 grid grid-cols-1 gap-6 px-4 md:grid-cols-2 md:px-0">
        {blogPosts.filter((post) => post.category === activeCategory).map((post) => (
          <BlogCard
            key={post.id}
            image={post.image}
            category={post.category}
            title={post.title}
            description={post.description}
            author={post.author}
            date={post.date}
          />
        ))}
      </div>
    </section>
  );
}
