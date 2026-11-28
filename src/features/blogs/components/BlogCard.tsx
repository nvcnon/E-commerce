import type { Blog } from "../../../types/blog";

const BlogCard = ({ img_1, title_1, paragraph_1 }: Blog) => {
  return (
    <section className="text-mist-600 dark:text-mist-400 bg-white dark:bg-mist-900">
      <img src={img_1} alt={title_1} />

      <h1 className="m-4 font-sans sm:font-bold">{title_1}</h1>

      <p className="m-4 line-clamp-1">{paragraph_1}</p>
    </section>
  );
};

export default BlogCard;
