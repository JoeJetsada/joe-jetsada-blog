import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import { formatDate } from "@/utils/formatDate";
import PostInteractionBar from "@/components/PostInteractionBar";

const API_URL = "https://blog-post-project-api.vercel.app/posts";

export default function PostPage() {
  const { postId } = useParams();
  const [post, setPost] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setIsLoading(true);
    setError(null);
    axios
      .get(`${API_URL}/${postId}`)
      .then(({ data }) => setPost(data))
      .catch((err) => { console.error(err); setError("Post not found."); })
      .finally(() => setIsLoading(false));
  }, [postId]);

  if (isLoading) {
    return (
      <p className="mt-20 text-center font-medium text-red-400">Loading...</p>
    );
  }

  if (error || !post) {
    return (
      <div className="mt-20 flex flex-col items-center gap-4 text-center">
        <p className="text-red-400">{error}</p>
        <Link to="/" className="text-sm text-green-300 hover:underline">
          ← Back to home
        </Link>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 md:px-8 backdrop-blur-md bg-white/70 rounded-xl my-6">
      <Link to="/" className="mb-6 inline-block text-sm text-red-400 hover:underline">
        ← Back
      </Link>

      <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-300">
        {post.category}
      </span>

      <h1 className="mt-4 text-3xl font-bold leading-tight text-accent-100">
        {post.title}
      </h1>

      <div className="mt-3 flex items-center gap-2">
        <div className="flex size-8 items-center justify-center rounded-full bg-green-200 text-xs font-semibold text-red-400">
          {post.author.charAt(0)}
        </div>
        <span className="text-sm font-medium text-red-300">{post.author}</span>
        <span className="text-red-300">·</span>
        <span className="text-sm text-red-300">{formatDate(post.date)}</span>
      </div>

      <img
        src={post.image}
        alt={post.title}
        className="mt-6 w-full rounded-2xl object-cover"
      />

      <div className="markdown mt-8 text-red-300">
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </div>

      <PostInteractionBar likeCount={post.likeCount ?? 0} postTitle={post.title} />
    </article>
  );
}
