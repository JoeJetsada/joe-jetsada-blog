import { Link } from "react-router-dom";
import { formatDate } from "@/utils/formatDate";

export default function BlogCard({ post }) {
  const { id, image, category, title, description, author, date } = post;
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl bg-white">
      <Link to={`/post/${id}`} className="aspect-[4/3] w-full overflow-hidden block">
        <img src={image} alt={title} className="h-full w-full object-cover transition-transform duration-300 hover:scale-105" />
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <span className="w-fit rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
          {category}
        </span>

        <Link to={`/post/${id}`}>
          <h3 className="text-lg font-semibold leading-snug text-accent-100 hover:underline">
            {title}
          </h3>
        </Link>

        <p className="line-clamp-2 flex-1 text-sm leading-relaxed text-red-400">
          {description}
        </p>

        <div className="flex items-center gap-2 pt-1">
          <div className="flex size-8 items-center justify-center rounded-full bg-green-200 text-xs font-semibold text-red-400">
            {author.charAt(0)}
          </div>
          <span className="text-sm font-medium text-red-300">{author}</span>
          <span className="text-red-300">·</span>
          <span className="text-sm text-red-300">{formatDate(date)}</span>
        </div>
      </div>
    </div>
  );
}
