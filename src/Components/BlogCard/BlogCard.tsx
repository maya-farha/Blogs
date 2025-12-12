import { useNavigate } from "react-router-dom";
import type { BlogCardProps } from "../../interfaces/interfaces";
import { RiArrowRightUpLine } from "react-icons/ri";

function BlogCard({ blog, className, width }: BlogCardProps) {
      const navigate = useNavigate();
      return (
            <div className={`${className}`}>
                  <div className={`mb-6`}>
                        <img
                              src={blog.image} alt="blog-image" className={`w-full h-60 object-cover ${width}`}
                        ></img>
                  </div>

                  <div>
                        <p className="text-[14px] font-semibold mb-3 text-purple ">
                              {blog.author} . {blog.date} {blog.id}
                        </p>

                        <div className="flex justify-between align-top gap-2.5 text-[24px] text-3A31 mb-3 dark:text-white">
                              <h2>{blog.title}</h2>

                              <button className="flex items-start" onClick={() => { navigate(`/blog/${blog.id}`) }}>
                                    <RiArrowRightUpLine />
                              </button>
                              
                        </div>

                        <p className="text-gray66 leading-6 mb-6">{blog.excerpt}</p>
                        <div className="flex gap-2 flex-wrap">

                              {blog.tags?.map((tag, index) => (
                                    <button className="px-2.5 mr-2 rounded-2xl "
                                          style={{
                                                backgroundColor: tag.styles.backgroundColor,
                                                color: tag.styles.textColor,
                                          }}
                                          key={index}>
                                          {tag.name}
                                    </button>
                              ))}
                        </div>
                  </div>
            </div>
      );
}

export default BlogCard;
