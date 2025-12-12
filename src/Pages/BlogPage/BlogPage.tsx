import { useSelector } from "react-redux";
import BlogSection from "../../Components/BlogSection/BlogSection";
import type { RootState } from "../../Redux/Store/Store";
import { useParams } from "react-router-dom";
import NewsLetterForm from "../../Components/NewsLetterForm/NewsLetterForm";
import { selectAllBlogs } from "../../Redux/Slice/Slice";
import BlogCard from "../../Components/BlogCard/BlogCard";

function BlogPage() {

      const allBlogs = useSelector((state: RootState) => selectAllBlogs(state));
      const { id } = useParams();

      const singlePost = allBlogs.find((post) => post.id == id);
      const recent = allBlogs.filter((post) => post.id != id).slice(0, 9)

      if (!singlePost) {
            return <div>no content to show</div>;
      }

      return (
            <div className="px-8 lg:px-28 flex flex-col-reverse md:grid md:grid-cols-[342px_1fr] md:gap-4 lg:gap-8">
                  <div className="col-start-2 row-start-2">
                        <NewsLetterForm></NewsLetterForm>
                  </div>

                  <div>
                        <h2 className="text-3A31 font-semibold text-[24px] mb-8">Recent blog posts</h2>
                        {
                              recent.map((blog, index) => (
                                    <div className="mb-8">
                                          <BlogCard blog={blog} key={index}></BlogCard>
                                    </div>
                              ))
                        }
                  </div>

                  <div>
                        <BlogSection blog={singlePost}></BlogSection>
                  </div>
            </div>
      );
}

export default BlogPage;
