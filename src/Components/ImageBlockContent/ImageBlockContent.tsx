import type { ImageBlock } from "../../interfaces/interfaces";

function ImageBlockContent({ data }: ImageBlock) {
      return (
            <div>
                  <figure className="text-gray66 dark:text-grayC0">
                        <p className="text-center font-bold  mt-3 lg:max-w-[80%] m-auto">
                              {data.title}
                        </p>

                        <div className=" m-auto">
                              <img src={data.url} alt={data.alt} className="w-full object-cover" />
                        </div>

                        {data.caption && (
                              <p className=" text-center lg:max-w-[80%] m-auto leading-6 mt-3">
                                    {data.caption}
                              </p>
                        )}

                  </figure>
            </div>
      );
}

export default ImageBlockContent;
