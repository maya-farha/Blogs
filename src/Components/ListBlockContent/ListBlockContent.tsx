import type { ListBlock } from "../../interfaces/interfaces";

function ListBlockContent({ data }: ListBlock) {
      return (
            <div className=" text-gray66 dark:text-grayC0">
                  {data.style == "ordered" ?
                        (
                              <ol className="list-decimal pl-6 leading-6">
                                    {data.items.map((item, index) => (
                                          <li key={index}>{item}</li>
                                    ))}
                              </ol>
                        )
                        :
                        (
                              <ul className="list-disc pl-6 leading-6">
                                    {data.items.map((item, index) => (
                                          <li key={index}>{item}</li>
                                    ))}
                              </ul>
                        )}
            </div>
      );
}

export default ListBlockContent;
