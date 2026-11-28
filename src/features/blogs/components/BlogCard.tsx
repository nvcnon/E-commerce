import type { Blog } from "../../../types/blog";

const BlogCard = ({ img_1, title_1, paragraph_1 }: Blog) => {
  return (
    <section>
      <img src={img_1} alt={title_1} />

      <h1 className="m-4 font-sans sm:font-bold text-mist-700">{title_1}</h1>

      <p className="text-mist-600 m-4 line-clamp-1">{paragraph_1}</p>
    </section>
  );
};

export default BlogCard;
