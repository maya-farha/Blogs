import { useSelector } from "react-redux";
import type { RootState } from "../../Redux/Store/Store";
import { selectAllBlogs } from "../../Redux/Slice/Slice";
import { useNavigate } from "react-router-dom";
import { RiArrowRightUpLine } from "react-icons/ri";

function RecentBlog() {

      const allBlogs = useSelector((state: RootState) => selectAllBlogs(state));
      const recentBlogs = allBlogs.slice(0, 4);
      const navigate = useNavigate();

      return (
            <div>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                        {recentBlogs.map((blog, index) => {

                              let gridSpanClass = "";
                              if (index === 0) gridSpanClass = "lg:row-span-2";
                              if (index === 3) gridSpanClass = "lg:col-span-2";

                              const isHorizontal = index === 1 || index === 2 || index === 3;
                              const flexDirectionClass = isHorizontal
                                    ? "flex flex-col md:flex-row"
                                    : "flex flex-col";

                              let imageSizeClass = "w-full h-60";

                              if (index === 1 || index === 2) {
                                    imageSizeClass = "w-full h-full md:w-[60%]";
                              } else if (index === 3) {
                                    imageSizeClass = "w-full h-full md:w-1/2 ";
                              }

                              return (
                                    <div key={blog.id} className={`${gridSpanClass} flex flex-col`}>
                                          <div className={`${flexDirectionClass} gap-6 items-start`}>

                                                <img
                                                      src={blog.image}
                                                      alt={blog.title}
                                                      className={`object-containe ${imageSizeClass}`}
                                                />

                                                <div className=" py-2">
                                                      <div>
                                                            <span className="text-purple-600 font-semibold text-sm block mb-2">
                                                                  {blog.author} • {blog.date}
                                                            </span>

                                                            <div className="flex justify-between align-top gap-2.5 text-[24px] text-3A31 mb-3 dark:text-white">
                                                                  <h2>{blog.title}</h2>
                                                                  <button
                                                                        className="flex items-start"
                                                                        onClick={() => {
                                                                              navigate(`/blog/${blog.id}`);
                                                                        }}
                                                                  >
                                                                        <RiArrowRightUpLine />
                                                                  </button>
                                                            </div>

                                                            <p className="text-gray66 leading-6 mb-6">{blog.excerpt}</p>
                                                            <div className="flex gap-2 ">
                                                                  {blog.tags?.map((tag, index) => (
                                                                        <button
                                                                              className="px-2.5 mr-2 rounded-2xl "
                                                                              style={{
                                                                                    backgroundColor: tag.styles.backgroundColor,
                                                                                    color: tag.styles.textColor,
                                                                              }}
                                                                              key={index}
                                                                        >
                                                                              {tag.name}
                                                                        </button>
                                                                  ))}
                                                            </div>
                                                      </div>
                                                </div>
                                          </div>
                                    </div>
                              );
                        })}
                  </div>
            </div>
      )
}

export default RecentBlog
