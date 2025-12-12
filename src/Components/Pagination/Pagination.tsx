import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../../Redux/Store/Store"; // Import type manually
import {
      selectPaginatedBlogs,
      nextPage,
      prevPage,
      setPage,
} from "../../Redux/Slice/Slice";
import BlogCard from "../BlogCard/BlogCard";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";


function Pagination() {
      const dispatch = useDispatch();
      const { currentBlogs, totalPages, currentPage } = useSelector(
            (state: RootState) => selectPaginatedBlogs(state)
      );

      const getPageNumbers = () => {
            const totalNumbers = 6;
            if (totalPages <= totalNumbers) {
                  return Array.from({ length: totalPages }, (_, i) => i + 1);
            }

            let startPage = Math.max(1, currentPage - 1);

            if (startPage === 1) startPage = 1;

            const endPage = startPage + 2;

            const fixedLastPages = [totalPages - 2, totalPages - 1, totalPages];

            if (endPage >= totalPages - 2) {
                  return [
                        1,
                        "...",
                        totalPages - 4,
                        totalPages - 3,
                        totalPages - 2,
                        totalPages - 1,
                        totalPages,
                  ];
            }

            return [startPage, startPage + 1, startPage + 2, "...", ...fixedLastPages];
      };

      return (
            <div>
                  <h2>Blog Page {currentPage}</h2>

                  <div className="grid gap-8 md:grid-cols-2 md:gap-x-4 md:gap-y-6 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-12">
                        {currentBlogs.map((blog) => (
                              <BlogCard blog={blog} horizontal={false} key={blog.id}></BlogCard>
                        ))}
                  </div>

                  <div className="flex  flex-col md:flex-row items-center justify-between border-t mt-[30px] pt-5 border-t-[#EAECF0]">
                        <button
                              className="flex items-center gap-2 text-gray66"
                              onClick={() => dispatch(prevPage())}
                              disabled={currentPage === 1}>
                              <FaArrowLeft />
                              Previous
                        </button>

                        <div className="flex items-center gap-2">
                              {getPageNumbers().map((page, index) => (
                                    <div key={index}>
                                          {page === "..." ? (
                                                <span className="w-10 h-10 flex items-center justify-center text-gray-400 text-lg pb-2">
                                                      ...
                                                </span>
                                          ) : (
                                                <button
                                                      onClick={() => dispatch(setPage(page as number))}
                                                      className={`
                                                            w-10 h-10 rounded-lg text-lg font-medium transition-all duration-200
                                                            flex items-center justify-center
                                                            ${currentPage === page
                                                                  ? "bg-purple-50 text-purple-600 dark:bg-white"
                                                                  : "text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800"
                                                            }`}>
                                                      {page}
                                                </button>
                                          )}
                                    </div>
                              ))}
                        </div>

                        <button
                              className="flex items-center gap-2 text-gray66"
                              onClick={() => dispatch(nextPage())}
                              disabled={currentPage === totalPages}
                        >
                              Next
                              <FaArrowRight />

                        </button>
                  </div>
            </div>
      )
}

export default Pagination

