import { ChevronDown, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

function ArticleSearchInput({ value, onChange }) {
  return (
    <div className="relative w-full md:max-w-[360px]">
      <Input
        type="text"
        placeholder="Search"
        aria-label="Search articles"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-12 rounded-lg border-green-300 bg-white pr-12 pl-4 text-base text-red-300 placeholder:text-red-200/80 focus-visible:ring-green-200/50 md:text-base"
      />
      <Search
        className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-accent-100"
        aria-hidden="true"
      />
    </div>
  );
}

function CategoryDropdown({ categories, activeCategory, onSelect }) {
  return (
    <div className="flex flex-col gap-1 md:hidden">
      <label htmlFor="category-select" className="text-base font-medium text-red-400">
        Category
      </label>
      <div className="relative">
        <select
          id="category-select"
          value={activeCategory}
          onChange={(e) => onSelect(e.target.value)}
          className="h-12 w-full appearance-none rounded-lg border border-green-200 bg-white pr-12 pl-4 text-base font-medium text-red-200 outline-none focus-visible:ring-3 focus-visible:ring-green-200"
        >
          {categories.map((category) => (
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
  );
}

function CategoryTabs({ categories, activeCategory, onSelect }) {
  return (
    <div className="hidden items-center gap-2 md:flex" role="tablist">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          role="tab"
          aria-selected={category === activeCategory}
          onClick={() => onSelect(category)}
          className={`rounded-lg px-5 py-3 text-base font-medium transition-colors ${
            category === activeCategory
              ? "bg-accent-100 text-text-300"
              : "text-red-300 hover:bg-red-200/50"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export default function ArticleFilterBar({
  categories,
  activeCategory,
  searchQuery,
  onCategoryChange,
  onSearchChange,
}) {
  return (
    <div className="flex flex-col gap-4 bg-green-200 px-4 py-4 md:flex-row-reverse md:items-center md:justify-between md:rounded-2xl md:px-6">
      <ArticleSearchInput value={searchQuery} onChange={onSearchChange} />
      <CategoryDropdown
        categories={categories}
        activeCategory={activeCategory}
        onSelect={onCategoryChange}
      />
      <CategoryTabs
        categories={categories}
        activeCategory={activeCategory}
        onSelect={onCategoryChange}
      />
    </div>
  );
}
