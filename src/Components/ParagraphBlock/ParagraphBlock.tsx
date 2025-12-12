import React from "react";
import type { TextSegment } from "../../interfaces/interfaces";

function ParagraphBlock({ segments }: { segments: TextSegment[] }) {
      return (
            <div>
                  <p className=" text-gray66 dark:text-grayC0 leading-6 py-3">
                        {segments.map((seg, index) => {
                              let content: React.ReactNode = seg.text;

                              if (seg.bold) {
                                    content = <strong className="font-bold ">{content}</strong>;
                              }

                              if (seg.link) {
                                    content = (
                                          <a href="#" className="  cursor-pointer underline hover:text-blue-400">
                                                {content}
                                          </a>
                                    );
                              }

                              return <div key={index}>{content}</div>;
                        })}
                  </p>
            </div>
      );
}

export default ParagraphBlock;
