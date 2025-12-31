// import { NavLink } from "react-router-dom";
import { IBlog } from "../../../types/blog-d-t";

const BlogItemTwo = ({ blog }: { blog: IBlog }) => {
  return (
    <article className="blog-meta-one mt-35 sm-mt-30 wow fadeInUp">
      <div className="post-data">
        <div className="post-info">
          <span className="fw-500 text-dark">{blog.author} -</span> {blog.date}
        </div>
          <h4 className="tran3s blog-title">{blog.title}</h4>
      </div>
      <figure
        className="post-img position-relative d-flex justify-content-end align-items-end m0"
        style={{ backgroundImage: `url(${blog.img})` }}
      >
          <i className="bi bi-arrow-up-right"></i>
      </figure>
    </article>
  );
};

export default BlogItemTwo;
