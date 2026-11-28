import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { Blog } from "../types/blog";
import { getBlogs } from "../services/api";
import Container from "../components/layout/Container";
import BlogCard from "../features/blogs/components/BlogCard";

const Blogs = () => {
  const [blogs, setBlogs] = useState<Blog[]>([]);

  useEffect(() => {
    getBlogs().then((data) => {
      setBlogs(data);
    });
  }, []);

  return (
    <section className="bg-white text-gray-500 dark:bg-black dark:text-gray-100">

    <Container>
      <div className="grid grid-cols-1 gap-6 p-4 md:grid-cols-2 md:gap-3 xl:grid-cols-12 xl:gap-3 xl:p-6">
        {blogs.map((item) => (
          <div className="md:col-span-1 xl:col-span-4 my-1 sm:my-2 shadow-xl ">
            <Link key={item.id} to={`/blogs/${item.id}`}>
              <BlogCard {...item} />
            </Link>
          </div>
        ))}
      </div>
    </Container>
    </section>
  );
};

export default Blogs;
