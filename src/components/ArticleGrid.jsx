import BlogCard from "@/components/BlogCard";
import { formatDate } from "@/utils/formatDate";

export default function ArticleGrid({ posts }) {
  return (
    <div className="mt-6 grid grid-cols-1 gap-6 px-4 md:grid-cols-2 md:px-0">
      {posts.map((post) => (
        <BlogCard
          key={post.id}
          id={post.id}
          image={post.image}
          category={post.category}
          title={post.title}
          description={post.description}
          author={post.author}
          date={formatDate(post.date)}
        />
      ))}
    </div>
  );
}
