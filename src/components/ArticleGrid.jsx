import BlogCard from "@/components/BlogCard";

export default function ArticleGrid({ posts }) {
  return (
    <div className="mt-6 grid grid-cols-1 gap-6 px-4 md:grid-cols-2 md:px-0">
      {posts.map((post) => (
        <BlogCard key={post.id} post={post} />
      ))}
    </div>
  );
}
