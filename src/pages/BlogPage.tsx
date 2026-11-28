import { useEffect, useState } from "react";
import Container from "../components/layout/Container";
import { getBlog } from "../services/api";
import type { Blog } from "../types/blog";
import { useParams } from "react-router-dom";

const BlogPage = () => {
  const params = useParams<{ id: string }>();
  const [blog, setBlog] = useState<Blog | null>(null);

  useEffect(() => {
    getBlog(params.id as string)
      .then((data) => {
        setBlog(data);
      })
      .catch((error) => {
        console.error("Failed to fetch Blog:", error);
      });
  }, [params.id]);
  return (
    <section className="py-5 px-3">
      <Container>
        <div>
          <img className="mx-auto my-10 rounded-2xl" src={blog?.img_1} alt="" />
          <h1 className="text-2xl my-5 font-sans text-mist-700">
            {blog?.title_1}
          </h1>
          <p className="my-5 font-sans text-mist-700">{blog?.paragraph_1}</p>

          <h1 className="text-2xl my-5 font-sans text-mist-700">
            {blog?.title_2}
          </h1>
          <p className="my-5 font-sans text-mist-700">{blog?.paragraph_2}</p>
          <img className="mx-auto my-10" src={blog?.img_2} alt="" />

          <h1 className="text-2xl my-5 font-sans text-mist-700">
            {blog?.title_3}
          </h1>
          <p className="my-5 font-sans text-mist-700">{blog?.paragraph_3}</p>
          <img className="mx-auto my-10" src={blog?.img_3} alt="" />
        </div>
      </Container>
    </section>
  );
};

export default BlogPage;
