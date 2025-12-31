import blog_data from "../../data/blog-data";
import BlogItemTwo from "./blog-item/blog-item-two";

const HomeTwoBlogs = () => {
  const blog_item = blog_data.filter((b) => b.page === "home");
  return (
    <div className="blog-section-one position-relative mt-150 lg-mt-80 pt-120 lg-pt-80 mb-50">
      <div className="container">
        <div className="position-relative">
          <div className="title-one mb-20 lg-mb-10">
            <h2>Latest News.</h2>
          </div>
          <p className="text-lg mb-40 lg-mb-10">
            Get the latest update, trips & tricks from our expert.
          </p>

          <div className="row gx-xxl-5">
            {blog_item.map((b, i) => (
              <div key={i} className="col-md-6">
                <BlogItemTwo blog={b} />
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

export default HomeTwoBlogs;
