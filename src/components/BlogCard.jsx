export default function BlogCard({ image, category, title, description, author, date }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl bg-white">
      {/* Thumbnail */}
      <div className="aspect-[4/3] w-full overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-3 p-5">
        {/* Category badge */}
        <span className="w-fit rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
          {category}
        </span>

        {/* Title */}
        <h3 className="text-lg font-semibold leading-snug text-brown-600">
          {title}
        </h3>

        {/* Description */}
        <p className="line-clamp-2 flex-1 text-sm leading-relaxed text-brown-400">
          {description}
        </p>

        {/* Author & Date */}
        <div className="flex items-center gap-2 pt-1">
          {/* Avatar placeholder */}
          <div className="flex size-8 items-center justify-center rounded-full bg-brown-300 text-xs font-semibold text-brown-600">
            {author.charAt(0)}
          </div>
          <span className="text-sm font-medium text-brown-500">{author}</span>
          <span className="text-brown-300">·</span>
          <span className="text-sm text-brown-400">{date}</span>
        </div>
      </div>
    </div>
  );
}
