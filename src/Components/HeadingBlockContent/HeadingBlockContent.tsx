import type { HeadingBlock } from "../../interfaces/interfaces";

function HeadingBlockContent({ data }: HeadingBlock) {
      let HeadingComponent;
      switch (data.level) {
            case 1:
                  HeadingComponent = (
                        <h1 className="text-4xl font-bold my-8">{data.text}</h1>
                  );
                  break;

            case 2:
                  HeadingComponent = <h2 className="text-[18px] font-bold">{data.text}</h2>;
                  break;

            case 3:
                  HeadingComponent = <h3 className="text-[16px]">{data.text}</h3>;
                  break;
                  
            default:
                  HeadingComponent = <h4 className="">{data.text}</h4>;
      }
      return (
            <div className=" text-gray66 dark:text-grayC0 mt-3">{HeadingComponent}</div>
      );
}

export default HeadingBlockContent;
