import articles from "../../../components/Our Rooms/post.json";
import Image from "next/image";

export async function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.id,
  }));
}

export default function BlogPage({ params }) {
  const blog = articles.find((item) => item.id === params.slug);
  const paragraphs = blog.description.split("\n");

  return (
    <div className="w-full">
      <div className="relative w-full h-[300px] sm:h-[250px] md:h-[500px] mb-8 overflow-hidden">
        <Image
          src={blog.image}
          alt={blog.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 max-w-4xl mx-auto">
          {blog.title}
        </h1>

        <div className="text-sm text-gray-600 mb-6 flex flex-wrap gap-2 sm:gap-4 max-w-4xl mx-auto">
          <span>{blog.date}</span>
          <span>•</span>
          <span>{blog.author}</span>
          <span>•</span>
          <span>{blog.category}</span>
          <span>•</span>
          <span>{blog.time}</span>
        </div>

        <div className="space-y-5 text-base sm:text-lg text-gray-800 leading-7 max-w-4xl mx-auto pb-10">
          {paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>
    </div>
  );
}
