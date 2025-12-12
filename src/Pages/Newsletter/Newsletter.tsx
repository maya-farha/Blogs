import { useSelector } from "react-redux";
import NewsLetterForm from "../../Components/NewsLetterForm/NewsLetterForm";
import type { RootState } from "../../Redux/Store/Store";
import BlogCard from "../../Components/BlogCard/BlogCard";
import { selectAllBlogs } from "../../Redux/Slice/Slice";

function Newsletter() {
      const allBlogs = useSelector((state: RootState) => selectAllBlogs(state)).slice(4, 7);

      return (
            <div className="p-8 pt-[30px] lg:p-28">
                  <NewsLetterForm></NewsLetterForm>
                  <div>
                        <h1>All Blogs</h1>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                              {allBlogs.map((blog, index) => (
                                    <BlogCard
                                          blog={blog}
                                          horizontal={false}
                                          className={index === 2 ? "md:col-span-2 lg:col-span-1" : ""}
                                          key={index}
                                    ></BlogCard>
                              ))}
                        </div>
                  </div>
            </div>
      );
}

export default Newsletter;
