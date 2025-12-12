import { Link } from "react-router-dom";

function NewsLetterForm() {
      return (
            <div>
                  <p className="text-purple text-[16px] font-semibold text-center mb-3">
                        Newlatters
                  </p>

                  <h1 className="text-[48px] font-semibold md:text-center mb-6 dark:text-white">
                        Stories and interviews
                  </h1>

                  <p className="text-gray66 text-[20px] font-normal leading-5 md:text-center m-auto  mb-10 dark:text-grayC0">
                        Subscribe to learn about new product features, the latest in technology, solutions, and updates.
                  </p>

                  <div className="max-w-[494px] md:m-auto">
                        <div className=" md:flex gap-4 mb-2">
                              <input type="text" placeholder="Enter your email"
                                    className="w-full px-4 py-3 border border-[var(--color-grayC0)] rounded-lg mb-3 md:mb-0 bg-white text-gray66">
                              </input>

                              <input type="submit" value="Subscribe"
                                    className="px-5 py-3 text-[16px] font-medium bg-purple7F text-white rounded-lg">
                              </input>
                        </div>

                        <p className="text-gray66 dark:text-grayC0 ">
                              We care about your data in our
                              <Link to="" className=" border-b">
                                    privacy policy
                              </Link>
                        </p>
                  </div>

            </div>
      );
}

export default NewsLetterForm;
