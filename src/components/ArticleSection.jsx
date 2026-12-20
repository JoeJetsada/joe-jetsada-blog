import ArticleFilterBar from "@/components/ArticleFilterBar";
import ArticleGrid from "@/components/ArticleGrid";
import { useArticlePosts } from "@/hooks/useArticlePosts";
import { Button } from "@/components/ui/button";

export default function ArticleSection() {
  const {
    categories,
    activeCategory,
    setActiveCategory,
    keyword,
    setKeyword,
    posts,
    isLoading,
    hasMore,
    loadMorePosts,
  } = useArticlePosts();

  const isInitialLoading = isLoading && posts.length === 0;
  const isLoadingMore = isLoading && posts.length > 0;
  const isEmpty = !isLoading && posts.length === 0;
  const showViewMore = !isLoading && hasMore;

  return (
    <section className="mx-auto w-full max-w-7xl pt-5 pb-10 md:px-12 md:pb-16 lg:px-[72px] backdrop-blur-md bg-white/50 rounded-t-xl">
      <div className="mb-4 px-4 md:mb-8 md:px-0">
        <h2 className="text-2xl font-semibold text-red-400">
          Latest articles
        </h2>
      </div>

      <ArticleFilterBar
        categories={categories}
        activeCategory={activeCategory}
        searchQuery={keyword}
        onCategoryChange={setActiveCategory}
        onSearchChange={setKeyword}
      />

      {isInitialLoading && (
        <p className="mt-10 text-center font-medium text-red-400">Loading...</p>
      )}

      {isEmpty && (
        <p className="mt-10 text-center text-red-400">No articles found.</p>
      )}

      {posts.length > 0 && <ArticleGrid posts={posts} />}

      {isLoadingMore && (
        <p className="mt-6 text-center font-medium text-red-400">Loading...</p>
      )}

      {showViewMore && (
        <div className="mt-8 flex justify-center px-4">
          <Button
            variant="accent"
            size="lg"
            onClick={loadMorePosts}
            className="px-8"
          >
            View More
          </Button>
        </div>
      )}
    </section>
  );
}
