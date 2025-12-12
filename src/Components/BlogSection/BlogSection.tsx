import type { Blog } from "../../interfaces/interfaces";
import HeadingBlockContent from "../HeadingBlockContent/HeadingBlockContent";
import ImageBlockContent from "../ImageBlockContent/ImageBlockContent";
import ListBlockContent from "../ListBlockContent/ListBlockContent";
import ParagraphBlock from "../ParagraphBlock/ParagraphBlock";
interface PropsBlock {
      blog: Blog;
}

function BlogSection({ blog }: PropsBlock) {
      return (
            <div>
                  <p className="text-purple text-[14px] font-semibold">{blog.date}</p>
                  <h1 className="text-3A31 text-[36px] font-bold leading-8 my-8">{blog.title}</h1>
                  <div className="">
                        <img src={blog.image} alt="" className="w-full object-cover"></img>
                  </div>
                  <div>
                        {blog.content?.map((block, index) => {
                              switch (block.type) {
                                    case "paragraph":
                                          return (
                                                <ParagraphBlock key={index} segments={block.data.segment} />
                                          );

                                    case "heading":
                                          return (
                                                <HeadingBlockContent
                                                      key={index}
                                                      data={block.data}
                                                      type="heading"
                                                />
                                          );

                                    case "image":
                                          return (
                                                <ImageBlockContent key={index} data={block.data} type="image" />
                                          );

                                    case "list":
                                          return (
                                                <ListBlockContent key={index} data={block.data} type="list" />
                                          );

                                    default:
                                          return null;
                              }
                        })}
                  </div>

                  <div className="flex gap-2 flex-wrap mt-6 mb-[72px] md:mb-0">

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
      );
}

export default BlogSection;
