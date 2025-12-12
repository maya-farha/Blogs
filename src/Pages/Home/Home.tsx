import Pagination from "../../Components/Pagination/Pagination";
import RecentBlog from "../../Components/RecentBlog/RecentBlog";

function Home() {

      return (
            <div>
                  <h1 className="text-[72px] text-center lg:text-[243.8px] font-bold border-y border-3A31 mt-5 md:mt-[30px] lg:mt-[50px]">
                        the blog
                  </h1>

                  <div className="p-8 pt-[30px] lg:p-28 ">
                        <h2 className="text-2xl font-semibold mb-6">Recent blog posts</h2>
                        <RecentBlog></RecentBlog>
                        <h1 className="text-[24px] font-semibold mb-8 text-3A31 dark:text-white mt-[30px]"> All blog posts</h1>
                        <Pagination></Pagination>
                  </div>
            </div>
      );
}

export default Home;
