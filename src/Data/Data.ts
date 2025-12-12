import type { Blog } from "../interfaces/interfaces";

const initialPostsData: Blog[] = [
      {
            id: "1",
            image: "/assets/imgs/Blog1.png",
            title: "UX review presentations",
            excerpt:
                  "How do you create compelling presentations that wow your colleagues and impress your manager?",
            author: "Olivia Rhye",
            date: "1 Jan 2023",
            tags: [
                  {
                        name: "Design",
                        styles: {
                              backgroundColor: "#F9F5FF",
                              textColor: "#6941C6",
                        },
                  },

                  {
                        name: "Research",
                        styles: {
                              backgroundColor: "#EEF4FF",
                              textColor: "#3538CD",
                        },
                  },

                  {
                        name: "Presentation",
                        styles: {
                              backgroundColor: "#FDF2FA",
                              textColor: "#C11574",
                        },
                  },
            ],
      },
      {
            id: "2",
            image: "/assets/imgs/Blog2.png",
            title: "Migrating to Linear 101",
            excerpt:
                  "Linear helps streamline software projects, sprints, tasks, and bug tracking. Here’s how to get...",
            author: "Phoenix Baker",
            date: "1 Jan 2023",
            tags: [
                  {
                        name: "Design",
                        styles: {
                              backgroundColor: "#F0F9FF",
                              textColor: "#026AA2",
                        },
                  },

                  {
                        name: "Research",
                        styles: {
                              backgroundColor: "#FDF2FA",
                              textColor: "#C11574",
                        },
                  },
            ],
      },
      {
            id: "3",
            image: "/assets/imgs/Blog3.png",
            title: "Building your API Stack",
            excerpt:
                  "The rise of RESTful APIs has been met by a rise in tools for creating, testing, and manag...",
            author: "Lana Steiner ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Design",
                        styles: {
                              backgroundColor: "#ECFDF3",
                              textColor: "#027A48",
                        },
                  },

                  {
                        name: "Research",
                        styles: {
                              backgroundColor: "#FDF2FA",
                              textColor: "#C11574",
                        },
                  },
            ],
      },
      {
            id: "4",
            image: "/assets/imgs/Blog4.png",
            title: "Grid system for better Design User Interface",
            excerpt:
                  "A grid system is a design tool used to arrange content on a webpage. It is a series of vertical and horizontal lines that create a matrix of intersecting points, which can be used to align and organize page elements. Grid systems are used to create a consistent look and feel across a website, and can help to make the layout more visually appealing and easier to navigate.",
            author: "Olivia Rhye ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Design",
                        styles: {
                              backgroundColor: "#F9F5FF",
                              textColor: "#6941C6",
                        },
                  },

                  {
                        name: "Interface",
                        styles: {
                              backgroundColor: "#FDF2FA",
                              textColor: "#C11574",
                        },
                  },
            ],
            content: [
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "A grid system is a design tool used to arrange content on a webpage. It is a series of vertical and horizontal lines that create a matrix of intersecting points, which can be used to align and organize page elements. Grid systems are used to create a consistent look and feel across a website, and can help to make the layout more visually appealing and easier to navigate.",
                                    },
                              ],
                        },
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "If you’ve been to New York City and have walked the streets, it is easy to figure out how to get from one place to another because of the grid system that the city is built on. Just as the predictability of a city grid helps locals and tourists get around easily, so do webpage grids provide a structure that guides users and designers alike. Because of their consistent reference point, grids improve page readability and scannability and allow people to quickly get where they need to go.",
                                    },
                              ],
                        },
                  },
                  {
                        type: "image",
                        data: {
                              title:
                                    "Definition: A grid is made up of columns, gutters, and margins that provide a structure for the layout of elements on a page.",
                              url: "/assets/imgs/Blog4_1.png",
                              alt: "Blog_image",
                              caption:
                                    "Definition: A grid is made up of columns, gutters, and margins that provide a structure for the layout of elements on a page.",
                        },
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "There are three common grid types used in websites and interfaces: column grid, modular grid, and hierarchical grid.",
                                    },
                              ],
                        },
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "Column grid involves dividing a page into vertical columns. UI elements and content are then aligned to these columns.",
                                    },
                              ],
                        },
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "Modular grid extends the column grid further by adding rows to it. This intersection of columns and rows make up modules to which elements and content are aligned. Modular grids are great for ecommerce and listing pages, as rows are repeatable to accommodate browsing.",
                                    },
                              ],
                        },
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "Hierarchical grid: Content is organized by importance using columns, rows, and modules. The most important elements and pieces of content take up the biggest pieces of the grid.",
                                    },
                              ],
                        },
                  },
                  {
                        type: "heading",
                        data: {
                              text: "Breaking Down the Grid",
                              level: 2,
                        },
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "Regardless of the type of grid you are using, the grid is made up of three elements: columns, gutters, and margins.",
                                    },
                              ],
                        },
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "Columns:",
                                          bold: true,
                                    },
                                    {
                                          text: " Columns take up most of the real estate in a grid. Elements and content are placed in columns. To adapt to any screen size, column widths are generally defined with percentages rather than fixed values and the number of columns will vary. For example, a grid on a mobile device might have 4 columns and a grid on a desktop might have 12 columns.",
                                    },
                              ],
                        },
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "Gutters:",
                                          bold: true,
                                    },
                                    {
                                          text: " The gutter is the space between columns that separates elements and content from different columns. Gutter widths are fixed values but can change based on different breakpoints. For example, wider gutters are appropriate for larger screens, whereas smaller gutters are appropriate for smaller screens like mobile.",
                                    },
                              ],
                        },
                  },
                  {
                        type: "image",
                        data: {
                              url: "/assets/imgs/Blog4_2.png",
                              alt: "blog_image",
                              caption:
                                    "Three elements make up any grid: (1) columns, (2) gutters, and (3) margins.",
                        },
                  },
                  {
                        type: "heading",
                        data: {
                              text: "Examples of Grids in Use",
                              level: 2,
                        },
                  },
                  {
                        type: "heading",
                        data: {
                              text: "Example 1: Hierarchical Grid",
                              level: 3,
                        },
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "Our first example is from",
                                    },
                                    {
                                          text: "The New York Times",
                                          link: true,
                                    },
                                    {
                                          text: "This screen utilizes a hierarchical grid to create a newspaper-like reading experience. At desktop screen size, two main columns make up the hierarchical grid. The most important news story takes up the most space in the grid, the left column, followed by secondary and tertiary stories, which take up the smaller column and modules on the right.",
                                    },
                              ],
                        },
                  },
                  {
                        type: "image",
                        data: {
                              url: "/assets/imgs/Blog4_3.png",
                              alt: "blog_image",
                              caption:
                                    "The New York Times uses a hierarchical grid to achieve its newspaper-like reading experience. (We highlighted the columns in yellow, the gutters in blue, and the margins in purple.)",
                        },
                  },
                  {
                        type: "heading",
                        data: {
                              text: "Example 2: Column Grid",
                              level: 3,
                        },
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "Our second example is from",
                                    },
                                    {
                                          text: " Ritual.com,",
                                          link: true,
                                    },
                                    {
                                          text: " a vitamin company. This design uses a column grid to create an attractive visual experience. At this screen size, four consistently sized columns make up the grid structure and elements are aligned to and within these columns. The gutters, the spaces in between the columns, are also consistently sized and help the user visually separate the different products. The margins are independently sized and are the same between the left and right sides.",
                                    },
                              ],
                        },
                  },
                  {
                        type: "image",
                        data: {
                              url: "/assets/imgs/Blog4_4.png",
                              alt: "blog_image",
                              caption:
                                    "Ritual’s four-column grid makes scanning products easy. (We highlighted the columns in yellow, the gutters in blue, and the margins in purple.)",
                        },
                  },

                  {
                        type: "heading",
                        data: {
                              text: "Example 3: Modular Grid",
                              level: 3,
                        },
                  },

                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "Our third example is from",
                                    },
                                    {
                                          text: " Behance",
                                          link: true,
                                    },
                                    {
                                          text: " a design library. The site’s design uses a modular grid to create a pleasant browsing experience. At desktop size, rows are made up of 4 consistently sized modules. Horizontal gutters are slightly thicker than vertical gutters and the margins are consistently sized on the left and right of the design. Like in previous example, the gutters visually separate each element",
                                    },
                              ],
                        },
                  },
                  {
                        type: "image",
                        data: {
                              url: "/assets/imgs/Blog4_5.png",
                              alt: "blog_image",
                              caption:
                                    "Behance’s design uses a modular grid, which allows users to easily browse. (We highlighted the columns in yellow, the gutters in blue, and the margins in purple.)",
                        },
                  },

                  {
                        type: "heading",
                        data: {
                              text: "Example 4: Breaking the Grid",
                              level: 3,
                        },
                  },

                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "Our last example is",
                                    },
                                    {
                                          text: " Shrine from Google’s Material Studies.",
                                          link: true,
                                    },
                                    {
                                          text: "This design uses a column grid, as we can see based on the left navigation, which is 2 columns wide. Look closely and you will see that some product images settle to the margins, while others do not. Breaking the grid like this makes it challenging to focus or quickly scan product images and calls more attention to some products over others. It is okay to break the grid every so often, as long as you have a valid reason for it. ",
                                    },
                              ],
                        },
                  },
                  {
                        type: "image",
                        data: {
                              url: "/assets/imgs/Blog4_6.png",
                              alt: "blog_image",
                              caption:
                                    "Breaking the grid produces a chaotic browsing experience for users. (We highlighted the columns in yellow, the gutters in blue, and the margins in purple.)",
                        },
                  },
                  {
                        type: "heading",
                        data: {
                              text: "Benefits of the Grid",
                              level: 3,
                        },
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "Using a grid benefits both end users and the designers alike:",
                                    },
                              ],
                        },
                  },
                  {
                        type: "list",
                        data: {
                              style: "unordered",
                              items: [
                                    "Designers can quickly put together well-aligned interfaces.",
                                    "Users can easily scan predictable grid-based interfaces.",
                                    "A good grid is easy to adapt to various screen sizes and orientations. In fact, grid layouts are an essential component of responsive web design. Responsive design uses breakpoints to determine the screen size threshold at which the layout should change. For example, a desktop screen may have 12 grid columns, which may be stacked on mobile so that the resulting layout has only 4 columns.",
                              ],
                        },
                  },
                  {
                        type: "image",
                        data: {
                              url: "/assets/imgs/Blog4_7.png",
                              alt: "blog_image",
                              caption:
                                    "At the mobile size, Behance’s one-column grid (left) was reflowed into a four-column grid structure (right).",
                        },
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "Even more importantly, the grid is not a throw-away concept. It is used by both designers and developers alike. Be sure to communicate with your developers the grid structure used when creating the design, so they can implement it accordingly.",
                                    },
                              ],
                        },
                  },
                  {
                        type: "heading",
                        data: {
                              text: "Choosing and Setting Up Your Grid",
                              level: 2,
                        },
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "How you use and set up a grid is fundamental to creating well thought out layouts and experiences for your user.",
                                    },
                              ],
                        },
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "Choose the right grid for your needs.",
                                          bold: true,
                                    },
                                    {
                                          text: "ake time to think through what type of grid ­— column, modular, or hierarchical — best suits your needs. A hierarchical grid may be the best fit if one item on your page will always be more important than the surrounding elements. For example, hierarchical grids are great for online news platforms. If the content you need to display is highly variable, consider using a basic column or modular grid, as these provide lots of flexibility when designing. For example, elements and content can span across multiple columns or modules or just one to fit design needs.",
                                    },
                              ],
                        },
                  },

                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "Spend time setting up your grid",
                                          bold: true,
                                    },
                                    {
                                          text: " Once you have figured out what type of grid will work well for your needs, start setting it up. Determine the number of columns and the margin and gutter sizes relative to your screen sizes. You will most likely want to prepare for mobile, tablet, and desktop screens. A 12-column grid at laptop or desktop size is generally flexible enough for most design needs. The number of columns will decrease as your device size decreases. Wireframing tools like Sketch and Figma have quick and easy ways to set up and edit your grid, even after you have started designing.",
                                    },
                              ],
                        },
                  },
                  {
                        type: "image",
                        data: {
                              url: "/assets/imgs/Blog4_8.png",
                              alt: "blog_image",
                              caption:
                                    "Easily set the number of columns, the gutter size, and margin size in Figma.",
                        },
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "Always place content within columns, not gutters.",
                                          bold: true,
                                    },
                                    {
                                          text: " The gutters should remain empty as you place elements on the grid in order to clearly separate and align content and elements.",
                                    },
                              ],
                        },
                  },
                  {
                        type: "image",
                        data: {
                              url: "/assets/imgs/Blog4_9.png",
                              alt: "blog_image",
                              caption:
                                    "Content or elements should be placed within and across columns, not gutters.",
                        },
                  },

                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "Consider using an 8px grid system.",
                                          bold: true,
                                    },
                                    {
                                          text: "For most common devices, the screen size in pixels is a multiple of 8. Keeping grid-component values at a multiple of 8 will generally make it easier to scale and implement a grid.",
                                    },
                              ],
                        },
                  },

                  {
                        type: "heading",
                        data: {
                              text: "Conclusion",
                              level: 2,
                        },
                  },

                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "Grids not only provide designers a structure on which to base layouts, but they also improve readability and scannability for end users. Use a good grid system that easily adapts to various screen sizes.",
                                    },
                              ],
                        },
                  },
            ],
      },

      {
            id: "5",
            image: "/assets/imgs/Blog5.png",
            title: "Bill Walsh leadership lessons",
            excerpt:
                  "Like to know the secrets of transforming a 2-14 team into a 3x Super Bowl winning Dynasty?",
            author: "Olivia Rhye ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Leadership",
                        styles: {
                              backgroundColor: "#F9F5FF",
                              textColor: "#6941C6",
                        },
                  },

                  {
                        name: "Management",
                        styles: {
                              backgroundColor: "#F8F9FC",
                              textColor: "#363F72",
                        },
                  },
            ],

            content: [
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          "text": "When Bill Walsh took over the San Francisco 49ers in 1979, they were widely considered the worst team in football. Within three years, they were Super Bowl champions. Walsh didn't achieve this turnaround by giving fiery locker room speeches about winning; he did it by implementing what he called the 'Standard of Performance.'"
                                    }
                              ]
                        }
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          "text": "Walsh’s philosophy was simple yet revolutionary: If you establish a standard of excellence in every small detail of your organization, the winning will happen automatically. As he famously stated, 'The score takes care of itself.'"
                                    }
                              ]
                        }
                  },
                  {
                        type: "image",
                        data: {
                              title: "Bill Walsh on the sidelines during the 1980s dynasty era.",
                              url: "/assets/imgs/Blog5_1.jpg",
                              alt: "Bill Walsh coaching",
                              caption: "Bill Walsh believed that champions behave like champions long before they actually win a title."
                        }
                  },
                  {
                        type: "heading",
                        data: {
                              text: "The Standard of Performance",
                              level: 2
                        }
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "The Standard of Performance was not a goal; it was a way of being. It applied to everyone, from the star quarterback to the receptionists. Walsh dictated exactly how phones should be answered, how shirts should be tucked in, and how practices should run down to the second."
                                    }
                              ]
                        }
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "Defining the standard:",
                                          bold: true
                                    },
                                    {
                                          text: " Walsh defined this as an expectation of effort and execution. It required a ferocious work ethic, respect for every person in the organization, and a commitment to learning. By focusing on these inputs, the anxiety of the 'outcome' (winning or losing) was removed."
                                    }
                              ]
                        }
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "In his book ",
                                    },
                                    {
                                          text: "The Score Takes Care of Itself,",
                                          link: true
                                    },
                                    {
                                          text: " Walsh explains that leaders must exhibit the behavior they expect from others. You cannot demand excellence if you are not modeling it yourself in your preparation and demeanor."
                                    }
                              ]
                        }
                  },
                  {
                        type: "image",
                        data: {
                              url: "/assets/imgs/Blog5_2.jpg",
                              alt: "49ers chalkboard strategy",
                              caption: "Preparation was the cornerstone of Walsh's leadership. He scripted the first 25 plays of every game to remove emotional decision-making."
                        }
                  },
                  {
                        type: "heading",
                        data: {
                              text: "Core Leadership Principles",
                              level: 2
                        }
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "While the Standard of Performance was the umbrella philosophy, Walsh relied on several specific tactics to lead his team effectively.",
                                    }
                              ]
                        }
                  },
                  {
                        type: "heading",
                        data: {
                              text: "1. Praise and Criticism",
                              level: 3
                        }
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "Walsh believed in being a teacher first. When he criticized, it was never personal; it was about the execution. He followed a specific pattern: few things are as destructive as vague praise or vague criticism. He believed feedback needed to be specific, accurate, and aimed at improvement."
                                    }
                              ]
                        }
                  },
                  {
                        type: "heading",
                        data: {
                              text: "2. Don't Get Too High or Too Low",
                              level: 3
                        }
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "Success Disease:",
                                          bold: true
                                    },
                                    {
                                          text: " Walsh warned against what he called the 'Success Disease'—the arrogance and complacency that often follows a win. He was often hardest on his team after a victory to ensure they didn't lose their edge."
                                    }
                              ]
                        }
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "Conversely, after a devastating loss, he was often the most supportive. A leader's job is to provide stability. If the leader rides an emotional rollercoaster, the organization will crumble under pressure."
                                    }
                              ]
                        }
                  },
                  {
                        type: "image",
                        data: {
                              url: "/assets/imgs/Blog5_3.jpg",
                              alt: "Super Bowl Trophy",
                              caption: "The result of the Standard of Performance: 3 Super Bowl wins under Walsh's tenure."
                        }
                  },
                  {
                        type: "heading",
                        data: {
                              text: "Four Pillars of the Walsh Way",
                              level: 3
                        }
                  },
                  {
                        type: "list",
                        data: {
                              style: "unordered",
                              items: [
                                    "Professionalism: Dress, speak, and act with class. Respect your colleagues.",
                                    "Accountability: There are no excuses. You are responsible for your specific role.",
                                    "Adaptability: Be willing to change your system (as Walsh did with the West Coast Offense) to fit your talent.",
                                    "Preparation: Account for every variable. Luck is what happens when preparation meets opportunity."
                              ]
                        }
                  },
                  {
                        type: "heading",
                        data: {
                              text: "Conclusion",
                              level: 2
                        }
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "Bill Walsh's legacy extends far beyond football. His methods teach us that obsessing over the finish line is counterproductive. Instead, if we focus on the process, master the details, and treat people with respect, the results we desire will inevitably follow.",
                                    }
                              ]
                        }
                  }
            ]
      },

      {
            id: "6",
            image: "/assets/imgs/Blog6.png",
            title: "PM mental models",
            excerpt:
                  "Mental models are simple expressions of complex processes or relationships.",
            author: "Demi WIlkinson ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Product",
                        styles: {
                              backgroundColor: "#F0F9FF",
                              textColor: "#026AA2",
                        },
                  },

                  {
                        name: "Research",
                        styles: {
                              backgroundColor: "#EEF4FF",
                              textColor: "#3538CD",
                        },
                  },

                  {
                        name: "Frameworks",
                        styles: {
                              backgroundColor: "#FFF6ED",
                              textColor: "#C4320A",
                        },
                  },
            ],
            content: [
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "As a Product Manager, you are constantly bombarded with information, requests, and data. The quality of your product depends entirely on the quality of your decisions. Mental models are simple expressions of complex processes that allow you to process this information faster and more accurately."
                                    }
                              ]
                        }
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "Charlie Munger, the partner of Warren Buffet, famously said: 'You can't really know anything if you just remember isolated facts. If the facts don't hang together on a latticework of theory, you don't have them in a usable form.' Here is that latticework for PMs."
                                    }
                              ]
                        }
                  },
                  {
                        type: "image",
                        data: {
                              title: "Mental models act as a lens to view complex problems.",
                              url: "/assets/imgs/Blog6_1.png",
                              alt: "Abstract illustration of thinking processes",
                              caption: "Mental models act as a lens to view complex problems, filtering out noise and highlighting key levers."
                        }
                  },
                  {
                        type: "heading",
                        data: {
                              text: "1. First Principles Thinking",
                              level: 2
                        }
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          "text": "First principles thinking involves breaking a problem down to its basic truths (what we know is absolutely true) and building up from there. It is the opposite of reasoning by analogy (doing something because others are doing it)."
                                    }
                              ]
                        }
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "Elon Musk uses this often. Instead of accepting that battery packs are expensive because they've always been expensive, he broke down the material cost of the components (cobalt, nickel, aluminum) and realized he could build them for a fraction of the price.",
                                          bold: false
                                    }
                              ]
                        }
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "For PMs:",
                                          bold: true
                                    },
                                    {
                                          text: " When a stakeholder says 'we need this feature because Competitor X has it,' use first principles. Ask: What user problem does this solve? Is this the only way to solve it?"
                                    }
                              ]
                        }
                  },
                  {
                        type: "heading",
                        data: {
                              text: "2. Inversion",
                              level: 2
                        }
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          "text": "Inversion is the practice of thinking backwards. Instead of asking 'How do we make this project successful?', ask 'What would cause this project to fail?'"
                                    }
                              ]
                        }
                  },
                  {
                        type: "list",
                        data: {
                              style: "unordered",
                              items: [
                                    "Identify the worst-case scenarios (e.g., zero user adoption, high churn, technical debt).",
                                    "Plan specifically to avoid those outcomes.",
                                    "It is often easier to avoid stupidity than to strive for brilliance."
                              ]
                        }
                  },
                  {
                        type: "image",
                        data: {
                              "url": "/assets/imgs/Blog6_2.png",
                              "alt": "Inversion thinking diagram",
                              "caption": "Inversion helps you identify risks before they become blockers."
                        }
                  },
                  {
                        type: "heading",
                        data: {
                              "text": "3. The Pareto Principle (80/20 Rule)",
                              "level": 2
                        }
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "The Pareto Principle states that roughly 80% of consequences come from 20% of the causes. In product management, this is everywhere:",
                                    }
                              ]
                        }
                  },
                  {
                        type: "list",
                        data: {
                              style: "unordered",
                              items: [
                                    "80% of usage comes from 20% of features.",
                                    "80% of support tickets come from 20% of bugs.",
                                    "80% of revenue comes from 20% of customers."
                              ]
                        }
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "Focus your roadmap on the vital few, not the trivial many. If you can identify the 20% of features that drive the most value, you can ship faster and with higher impact.",
                                          bold: false
                                    }
                              ]
                        }
                  },
                  {
                        type: "heading",
                        data: {
                              text: "4. Opportunity Cost",
                              level: 2
                        }
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "Every decision to build something is a decision NOT to build something else. This is opportunity cost. It's easy to say yes to a good idea, but hard to say no to a good idea so you can say yes to a "
                                    },
                                    {
                                          text: "great",
                                          bold: true
                                    },
                                    {
                                          text: " idea."
                                    }
                              ]
                        }
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "When prioritizing, don't just look at the value of feature A. Look at the value of feature B that you are sacrificing to build A.",
                                          bold: false
                                    }
                              ]
                        }
                  },
                  {
                        type: "heading",
                        data: {
                              text: "Conclusion",
                              level: 2
                        }
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "Mental models are not checklists; they are habits. The next time you are faced with a difficult prioritization decision or a complex user problem, pause and ask: 'Which model fits this situation?' Building this muscle takes time, but it is the difference between a good PM and a great one."
                                    }
                              ]
                        }
                  }
            ]

      },

      {
            id: "7",
            image: "/assets/imgs/Blog7.png",
            title: "What is Wireframing?",
            excerpt:
                  "Introduction to Wireframing and its Principles. Learn from the best in the industry.",
            author: "Candice Wu ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Design",
                        styles: {
                              backgroundColor: "#F9F5FF",
                              textColor: "#6941C6",
                        },
                  },

                  {
                        name: "Research",
                        styles: {
                              backgroundColor: "#EEF4FF",
                              textColor: "#3538CD",
                        },
                  },
            ],
      },

      {
            id: "8",
            image: "/assets/imgs/Blog8.png",
            title: "How collaboration makes us better designers",
            excerpt:
                  "Collaboration can make our teams stronger, and our individual designs better.",
            author: "Natali Craig ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Design",
                        styles: {
                              backgroundColor: "#F9F5FF",
                              textColor: "#6941C6",
                        },
                  },

                  {
                        name: "Research",
                        styles: {
                              backgroundColor: "#EEF4FF",
                              textColor: "#3538CD",
                        },
                  },
            ],
      },

      {
            id: "9",
            image: "/assets/imgs/Blog9.png",
            title: "Our top 10 Javascript frameworks to use",
            excerpt:
                  "JavaScript frameworks make development easy with extensive features and functionalities.",
            author: "Drew Cano ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Software Development",
                        styles: {
                              backgroundColor: "#ECFDF3",
                              textColor: "#027A48",
                        },
                  },

                  {
                        name: "Tools",
                        styles: {
                              backgroundColor: "#FDF2FA",
                              textColor: "#C11574",
                        },
                  },

                  {
                        name: "SaaS",
                        styles: {
                              backgroundColor: "#FDF2FA",
                              textColor: "#C11574",
                        },
                  },
            ],
      },

      {
            id: "10",
            image: "/assets/imgs/Blog10.png",
            title: "Podcast: Creating a better CX Community",
            excerpt:
                  "Starting a community doesn’t need to be complicated, but how do you get started?",
            author: "Drew Cano ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Podcasts",
                        styles: {
                              backgroundColor: "#F9F5FF",
                              textColor: "#6941C6",
                        },
                  },

                  {
                        name: "Customer Success",
                        styles: {
                              backgroundColor: "#F8F9FC",
                              textColor: "#363F72",
                        },
                  },
            ],
      },

      {
            id: "1",
            image: "/assets/imgs/Blog1.png",
            title: "UX review presentations",
            excerpt:
                  "How do you create compelling presentations that wow your colleagues and impress your manager?",
            author: "Olivia Rhye",
            date: "1 Jan 2023",
            tags: [
                  {
                        name: "Design",
                        styles: {
                              backgroundColor: "#F9F5FF",
                              textColor: "#6941C6",
                        },
                  },

                  {
                        name: "Research",
                        styles: {
                              backgroundColor: "#EEF4FF",
                              textColor: "#3538CD",
                        },
                  },

                  {
                        name: "Presentation",
                        styles: {
                              backgroundColor: "#FDF2FA",
                              textColor: "#C11574",
                        },
                  },
            ],
      },
      {
            id: "2",
            image: "/assets/imgs/Blog2.png",
            title: "Migrating to Linear 101",
            excerpt:
                  "Linear helps streamline software projects, sprints, tasks, and bug tracking. Here’s how to get...",
            author: "Phoenix Baker",
            date: "1 Jan 2023",
            tags: [
                  {
                        name: "Design",
                        styles: {
                              backgroundColor: "#F0F9FF",
                              textColor: "#026AA2",
                        },
                  },

                  {
                        name: "Research",
                        styles: {
                              backgroundColor: "#FDF2FA",
                              textColor: "#C11574",
                        },
                  },
            ],
      },
      {
            id: "3",
            image: "/assets/imgs/Blog3.png",
            title: "Building your API Stack",
            excerpt:
                  "The rise of RESTful APIs has been met by a rise in tools for creating, testing, and manag...",
            author: "Lana Steiner ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Design",
                        styles: {
                              backgroundColor: "#ECFDF3",
                              textColor: "#027A48",
                        },
                  },

                  {
                        name: "Research",
                        styles: {
                              backgroundColor: "#FDF2FA",
                              textColor: "#C11574",
                        },
                  },
            ],
      },
      {
            id: "4",
            image: "/assets/imgs/Blog4.png",
            title: "Grid system for better Design User Interface",
            excerpt:
                  "A grid system is a design tool used to arrange content on a webpage. It is a series of vertical and horizontal lines that create a matrix of intersecting points, which can be used to align and organize page elements. Grid systems are used to create a consistent look and feel across a website, and can help to make the layout more visually appealing and easier to navigate.",
            author: "Olivia Rhye ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Design",
                        styles: {
                              backgroundColor: "#F9F5FF",
                              textColor: "#6941C6",
                        },
                  },

                  {
                        name: "Interface",
                        styles: {
                              backgroundColor: "#FDF2FA",
                              textColor: "#C11574",
                        },
                  },
            ],
            content: [
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "A grid system is a design tool used to arrange content on a webpage. It is a series of vertical and horizontal lines that create a matrix of intersecting points, which can be used to align and organize page elements. Grid systems are used to create a consistent look and feel across a website, and can help to make the layout more visually appealing and easier to navigate.",
                                    },
                              ],
                        },
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "If you’ve been to New York City and have walked the streets, it is easy to figure out how to get from one place to another because of the grid system that the city is built on. Just as the predictability of a city grid helps locals and tourists get around easily, so do webpage grids provide a structure that guides users and designers alike. Because of their consistent reference point, grids improve page readability and scannability and allow people to quickly get where they need to go.",
                                    },
                              ],
                        },
                  },
                  {
                        type: "image",
                        data: {
                              title:
                                    "Definition: A grid is made up of columns, gutters, and margins that provide a structure for the layout of elements on a page.",
                              url: "/assets/imgs/Blog4_1.png",
                              alt: "Blog_image",
                              caption:
                                    "Definition: A grid is made up of columns, gutters, and margins that provide a structure for the layout of elements on a page.",
                        },
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "There are three common grid types used in websites and interfaces: column grid, modular grid, and hierarchical grid.",
                                    },
                              ],
                        },
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "Column grid involves dividing a page into vertical columns. UI elements and content are then aligned to these columns.",
                                    },
                              ],
                        },
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "Modular grid extends the column grid further by adding rows to it. This intersection of columns and rows make up modules to which elements and content are aligned. Modular grids are great for ecommerce and listing pages, as rows are repeatable to accommodate browsing.",
                                    },
                              ],
                        },
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "Hierarchical grid: Content is organized by importance using columns, rows, and modules. The most important elements and pieces of content take up the biggest pieces of the grid.",
                                    },
                              ],
                        },
                  },
                  {
                        type: "heading",
                        data: {
                              text: "Breaking Down the Grid",
                              level: 2,
                        },
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "Regardless of the type of grid you are using, the grid is made up of three elements: columns, gutters, and margins.",
                                    },
                              ],
                        },
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "Columns:",
                                          bold: true,
                                    },
                                    {
                                          text: " Columns take up most of the real estate in a grid. Elements and content are placed in columns. To adapt to any screen size, column widths are generally defined with percentages rather than fixed values and the number of columns will vary. For example, a grid on a mobile device might have 4 columns and a grid on a desktop might have 12 columns.",
                                    },
                              ],
                        },
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "Gutters:",
                                          bold: true,
                                    },
                                    {
                                          text: " The gutter is the space between columns that separates elements and content from different columns. Gutter widths are fixed values but can change based on different breakpoints. For example, wider gutters are appropriate for larger screens, whereas smaller gutters are appropriate for smaller screens like mobile.",
                                    },
                              ],
                        },
                  },
                  {
                        type: "image",
                        data: {
                              url: "/assets/imgs/Blog4_2.png",
                              alt: "blog_image",
                              caption:
                                    "Three elements make up any grid: (1) columns, (2) gutters, and (3) margins.",
                        },
                  },
                  {
                        type: "heading",
                        data: {
                              text: "Examples of Grids in Use",
                              level: 2,
                        },
                  },
                  {
                        type: "heading",
                        data: {
                              text: "Example 1: Hierarchical Grid",
                              level: 3,
                        },
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "Our first example is from",
                                    },
                                    {
                                          text: "The New York Times",
                                          link: true,
                                    },
                                    {
                                          text: "This screen utilizes a hierarchical grid to create a newspaper-like reading experience. At desktop screen size, two main columns make up the hierarchical grid. The most important news story takes up the most space in the grid, the left column, followed by secondary and tertiary stories, which take up the smaller column and modules on the right.",
                                    },
                              ],
                        },
                  },
                  {
                        type: "image",
                        data: {
                              url: "/assets/imgs/Blog4_3.png",
                              alt: "blog_image",
                              caption:
                                    "The New York Times uses a hierarchical grid to achieve its newspaper-like reading experience. (We highlighted the columns in yellow, the gutters in blue, and the margins in purple.)",
                        },
                  },
                  {
                        type: "heading",
                        data: {
                              text: "Example 2: Column Grid",
                              level: 3,
                        },
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "Our second example is from",
                                    },
                                    {
                                          text: " Ritual.com,",
                                          link: true,
                                    },
                                    {
                                          text: " a vitamin company. This design uses a column grid to create an attractive visual experience. At this screen size, four consistently sized columns make up the grid structure and elements are aligned to and within these columns. The gutters, the spaces in between the columns, are also consistently sized and help the user visually separate the different products. The margins are independently sized and are the same between the left and right sides.",
                                    },
                              ],
                        },
                  },
                  {
                        type: "image",
                        data: {
                              url: "/assets/imgs/Blog4_4.png",
                              alt: "blog_image",
                              caption:
                                    "Ritual’s four-column grid makes scanning products easy. (We highlighted the columns in yellow, the gutters in blue, and the margins in purple.)",
                        },
                  },

                  {
                        type: "heading",
                        data: {
                              text: "Example 3: Modular Grid",
                              level: 3,
                        },
                  },

                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "Our third example is from",
                                    },
                                    {
                                          text: " Behance",
                                          link: true,
                                    },
                                    {
                                          text: " a design library. The site’s design uses a modular grid to create a pleasant browsing experience. At desktop size, rows are made up of 4 consistently sized modules. Horizontal gutters are slightly thicker than vertical gutters and the margins are consistently sized on the left and right of the design. Like in previous example, the gutters visually separate each element",
                                    },
                              ],
                        },
                  },
                  {
                        type: "image",
                        data: {
                              url: "/assets/imgs/Blog4_5.png",
                              alt: "blog_image",
                              caption:
                                    "Behance’s design uses a modular grid, which allows users to easily browse. (We highlighted the columns in yellow, the gutters in blue, and the margins in purple.)",
                        },
                  },

                  {
                        type: "heading",
                        data: {
                              text: "Example 4: Breaking the Grid",
                              level: 3,
                        },
                  },

                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "Our last example is",
                                    },
                                    {
                                          text: " Shrine from Google’s Material Studies.",
                                          link: true,
                                    },
                                    {
                                          text: "This design uses a column grid, as we can see based on the left navigation, which is 2 columns wide. Look closely and you will see that some product images settle to the margins, while others do not. Breaking the grid like this makes it challenging to focus or quickly scan product images and calls more attention to some products over others. It is okay to break the grid every so often, as long as you have a valid reason for it. ",
                                    },
                              ],
                        },
                  },
                  {
                        type: "image",
                        data: {
                              url: "/assets/imgs/Blog4_6.png",
                              alt: "blog_image",
                              caption:
                                    "Breaking the grid produces a chaotic browsing experience for users. (We highlighted the columns in yellow, the gutters in blue, and the margins in purple.)",
                        },
                  },
                  {
                        type: "heading",
                        data: {
                              text: "Benefits of the Grid",
                              level: 3,
                        },
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "Using a grid benefits both end users and the designers alike:",
                                    },
                              ],
                        },
                  },
                  {
                        type: "list",
                        data: {
                              style: "unordered",
                              items: [
                                    "Designers can quickly put together well-aligned interfaces.",
                                    "Users can easily scan predictable grid-based interfaces.",
                                    "A good grid is easy to adapt to various screen sizes and orientations. In fact, grid layouts are an essential component of responsive web design. Responsive design uses breakpoints to determine the screen size threshold at which the layout should change. For example, a desktop screen may have 12 grid columns, which may be stacked on mobile so that the resulting layout has only 4 columns.",
                              ],
                        },
                  },
                  {
                        type: "image",
                        data: {
                              url: "/assets/imgs/Blog4_7.png",
                              alt: "blog_image",
                              caption:
                                    "At the mobile size, Behance’s one-column grid (left) was reflowed into a four-column grid structure (right).",
                        },
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "Even more importantly, the grid is not a throw-away concept. It is used by both designers and developers alike. Be sure to communicate with your developers the grid structure used when creating the design, so they can implement it accordingly.",
                                    },
                              ],
                        },
                  },
                  {
                        type: "heading",
                        data: {
                              text: "Choosing and Setting Up Your Grid",
                              level: 2,
                        },
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "How you use and set up a grid is fundamental to creating well thought out layouts and experiences for your user.",
                                    },
                              ],
                        },
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "Choose the right grid for your needs.",
                                          bold: true,
                                    },
                                    {
                                          text: "ake time to think through what type of grid ­— column, modular, or hierarchical — best suits your needs. A hierarchical grid may be the best fit if one item on your page will always be more important than the surrounding elements. For example, hierarchical grids are great for online news platforms. If the content you need to display is highly variable, consider using a basic column or modular grid, as these provide lots of flexibility when designing. For example, elements and content can span across multiple columns or modules or just one to fit design needs.",
                                    },
                              ],
                        },
                  },

                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "Spend time setting up your grid",
                                          bold: true,
                                    },
                                    {
                                          text: " Once you have figured out what type of grid will work well for your needs, start setting it up. Determine the number of columns and the margin and gutter sizes relative to your screen sizes. You will most likely want to prepare for mobile, tablet, and desktop screens. A 12-column grid at laptop or desktop size is generally flexible enough for most design needs. The number of columns will decrease as your device size decreases. Wireframing tools like Sketch and Figma have quick and easy ways to set up and edit your grid, even after you have started designing.",
                                    },
                              ],
                        },
                  },
                  {
                        type: "image",
                        data: {
                              url: "/assets/imgs/Blog4_8.png",
                              alt: "blog_image",
                              caption:
                                    "Easily set the number of columns, the gutter size, and margin size in Figma.",
                        },
                  },
                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "Always place content within columns, not gutters.",
                                          bold: true,
                                    },
                                    {
                                          text: " The gutters should remain empty as you place elements on the grid in order to clearly separate and align content and elements.",
                                    },
                              ],
                        },
                  },
                  {
                        type: "image",
                        data: {
                              url: "/assets/imgs/Blog4_9.png",
                              alt: "blog_image",
                              caption:
                                    "Content or elements should be placed within and across columns, not gutters.",
                        },
                  },

                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "Consider using an 8px grid system.",
                                          bold: true,
                                    },
                                    {
                                          text: "For most common devices, the screen size in pixels is a multiple of 8. Keeping grid-component values at a multiple of 8 will generally make it easier to scale and implement a grid.",
                                    },
                              ],
                        },
                  },

                  {
                        type: "heading",
                        data: {
                              text: "Conclusion",
                              level: 2,
                        },
                  },

                  {
                        type: "paragraph",
                        data: {
                              segment: [
                                    {
                                          text: "Grids not only provide designers a structure on which to base layouts, but they also improve readability and scannability for end users. Use a good grid system that easily adapts to various screen sizes.",
                                    },
                              ],
                        },
                  },
            ],
      },

      {
            id: "5",
            image: "/assets/imgs/Blog5.png",
            title: "Bill Walsh leadership lessons",
            excerpt:
                  "Like to know the secrets of transforming a 2-14 team into a 3x Super Bowl winning Dynasty?",
            author: "Olivia Rhye ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Leadership",
                        styles: {
                              backgroundColor: "#F9F5FF",
                              textColor: "#6941C6",
                        },
                  },

                  {
                        name: "Management",
                        styles: {
                              backgroundColor: "#F8F9FC",
                              textColor: "#363F72",
                        },
                  },
            ],
      },

      {
            id: "6",
            image: "/assets/imgs/Blog6.png",
            title: "PM mental models",
            excerpt:
                  "Mental models are simple expressions of complex processes or relationships.",
            author: "Demi WIlkinson ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Product",
                        styles: {
                              backgroundColor: "#F0F9FF",
                              textColor: "#026AA2",
                        },
                  },

                  {
                        name: "Research",
                        styles: {
                              backgroundColor: "#EEF4FF",
                              textColor: "#3538CD",
                        },
                  },

                  {
                        name: "Frameworks",
                        styles: {
                              backgroundColor: "#FFF6ED",
                              textColor: "#C4320A",
                        },
                  },
            ],
      },

      {
            id: "7",
            image: "/assets/imgs/Blog7.png",
            title: "What is Wireframing?",
            excerpt:
                  "Introduction to Wireframing and its Principles. Learn from the best in the industry.",
            author: "Candice Wu ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Design",
                        styles: {
                              backgroundColor: "#F9F5FF",
                              textColor: "#6941C6",
                        },
                  },

                  {
                        name: "Research",
                        styles: {
                              backgroundColor: "#EEF4FF",
                              textColor: "#3538CD",
                        },
                  },
            ],
      },

      {
            id: "8",
            image: "/assets/imgs/Blog8.png",
            title: "How collaboration makes us better designers",
            excerpt:
                  "Collaboration can make our teams stronger, and our individual designs better.",
            author: "Natali Craig ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Design",
                        styles: {
                              backgroundColor: "#F9F5FF",
                              textColor: "#6941C6",
                        },
                  },

                  {
                        name: "Research",
                        styles: {
                              backgroundColor: "#EEF4FF",
                              textColor: "#3538CD",
                        },
                  },
            ],
      },

      {
            id: "9",
            image: "/assets/imgs/Blog9.png",
            title: "Our top 10 Javascript frameworks to use",
            excerpt:
                  "JavaScript frameworks make development easy with extensive features and functionalities.",
            author: "Drew Cano ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Software Development",
                        styles: {
                              backgroundColor: "#ECFDF3",
                              textColor: "#027A48",
                        },
                  },

                  {
                        name: "Tools",
                        styles: {
                              backgroundColor: "#FDF2FA",
                              textColor: "#C11574",
                        },
                  },

                  {
                        name: "SaaS",
                        styles: {
                              backgroundColor: "#FDF2FA",
                              textColor: "#C11574",
                        },
                  },
            ],
      },

      {
            id: "10",
            image: "/assets/imgs/Blog10.png",
            title: "Podcast: Creating a better CX Community",
            excerpt:
                  "Starting a community doesn’t need to be complicated, but how do you get started?",
            author: "Drew Cano ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Podcasts",
                        styles: {
                              backgroundColor: "#F9F5FF",
                              textColor: "#6941C6",
                        },
                  },

                  {
                        name: "Customer Success",
                        styles: {
                              backgroundColor: "#F8F9FC",
                              textColor: "#363F72",
                        },
                  },
            ],
      },

      {
            id: "5",
            image: "/assets/imgs/Blog5.png",
            title: "Bill Walsh leadership lessons",
            excerpt:
                  "Like to know the secrets of transforming a 2-14 team into a 3x Super Bowl winning Dynasty?",
            author: "Olivia Rhye ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Leadership",
                        styles: {
                              backgroundColor: "#F9F5FF",
                              textColor: "#6941C6",
                        },
                  },

                  {
                        name: "Management",
                        styles: {
                              backgroundColor: "#F8F9FC",
                              textColor: "#363F72",
                        },
                  },
            ],
      },

      {
            id: "6",
            image: "/assets/imgs/Blog6.png",
            title: "PM mental models",
            excerpt:
                  "Mental models are simple expressions of complex processes or relationships.",
            author: "Demi WIlkinson ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Product",
                        styles: {
                              backgroundColor: "#F0F9FF",
                              textColor: "#026AA2",
                        },
                  },

                  {
                        name: "Research",
                        styles: {
                              backgroundColor: "#EEF4FF",
                              textColor: "#3538CD",
                        },
                  },

                  {
                        name: "Frameworks",
                        styles: {
                              backgroundColor: "#FFF6ED",
                              textColor: "#C4320A",
                        },
                  },
            ],
      },

      {
            id: "7",
            image: "/assets/imgs/Blog7.png",
            title: "What is Wireframing?",
            excerpt:
                  "Introduction to Wireframing and its Principles. Learn from the best in the industry.",
            author: "Candice Wu ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Design",
                        styles: {
                              backgroundColor: "#F9F5FF",
                              textColor: "#6941C6",
                        },
                  },

                  {
                        name: "Research",
                        styles: {
                              backgroundColor: "#EEF4FF",
                              textColor: "#3538CD",
                        },
                  },
            ],
      },

      {
            id: "8",
            image: "/assets/imgs/Blog8.png",
            title: "How collaboration makes us better designers",
            excerpt:
                  "Collaboration can make our teams stronger, and our individual designs better.",
            author: "Natali Craig ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Design",
                        styles: {
                              backgroundColor: "#F9F5FF",
                              textColor: "#6941C6",
                        },
                  },

                  {
                        name: "Research",
                        styles: {
                              backgroundColor: "#EEF4FF",
                              textColor: "#3538CD",
                        },
                  },
            ],
      },

      {
            id: "9",
            image: "/assets/imgs/Blog9.png",
            title: "Our top 10 Javascript frameworks to use",
            excerpt:
                  "JavaScript frameworks make development easy with extensive features and functionalities.",
            author: "Drew Cano ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Software Development",
                        styles: {
                              backgroundColor: "#ECFDF3",
                              textColor: "#027A48",
                        },
                  },

                  {
                        name: "Tools",
                        styles: {
                              backgroundColor: "#FDF2FA",
                              textColor: "#C11574",
                        },
                  },

                  {
                        name: "SaaS",
                        styles: {
                              backgroundColor: "#FDF2FA",
                              textColor: "#C11574",
                        },
                  },
            ],
      },

      {
            id: "10",
            image: "/assets/imgs/Blog10.png",
            title: "Podcast: Creating a better CX Community",
            excerpt:
                  "Starting a community doesn’t need to be complicated, but how do you get started?",
            author: "Drew Cano ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Podcasts",
                        styles: {
                              backgroundColor: "#F9F5FF",
                              textColor: "#6941C6",
                        },
                  },

                  {
                        name: "Customer Success",
                        styles: {
                              backgroundColor: "#F8F9FC",
                              textColor: "#363F72",
                        },
                  },
            ],
      },

      {
            id: "5",
            image: "/assets/imgs/Blog5.png",
            title: "Bill Walsh leadership lessons",
            excerpt:
                  "Like to know the secrets of transforming a 2-14 team into a 3x Super Bowl winning Dynasty?",
            author: "Olivia Rhye ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Leadership",
                        styles: {
                              backgroundColor: "#F9F5FF",
                              textColor: "#6941C6",
                        },
                  },

                  {
                        name: "Management",
                        styles: {
                              backgroundColor: "#F8F9FC",
                              textColor: "#363F72",
                        },
                  },
            ],
      },

      {
            id: "6",
            image: "/assets/imgs/Blog6.png",
            title: "PM mental models",
            excerpt:
                  "Mental models are simple expressions of complex processes or relationships.",
            author: "Demi WIlkinson ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Product",
                        styles: {
                              backgroundColor: "#F0F9FF",
                              textColor: "#026AA2",
                        },
                  },

                  {
                        name: "Research",
                        styles: {
                              backgroundColor: "#EEF4FF",
                              textColor: "#3538CD",
                        },
                  },

                  {
                        name: "Frameworks",
                        styles: {
                              backgroundColor: "#FFF6ED",
                              textColor: "#C4320A",
                        },
                  },
            ],
      },

      {
            id: "7",
            image: "/assets/imgs/Blog7.png",
            title: "What is Wireframing?",
            excerpt:
                  "Introduction to Wireframing and its Principles. Learn from the best in the industry.",
            author: "Candice Wu ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Design",
                        styles: {
                              backgroundColor: "#F9F5FF",
                              textColor: "#6941C6",
                        },
                  },

                  {
                        name: "Research",
                        styles: {
                              backgroundColor: "#EEF4FF",
                              textColor: "#3538CD",
                        },
                  },
            ],
      },

      {
            id: "8",
            image: "/assets/imgs/Blog8.png",
            title: "How collaboration makes us better designers",
            excerpt:
                  "Collaboration can make our teams stronger, and our individual designs better.",
            author: "Natali Craig ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Design",
                        styles: {
                              backgroundColor: "#F9F5FF",
                              textColor: "#6941C6",
                        },
                  },

                  {
                        name: "Research",
                        styles: {
                              backgroundColor: "#EEF4FF",
                              textColor: "#3538CD",
                        },
                  },
            ],
      },

      {
            id: "9",
            image: "/assets/imgs/Blog9.png",
            title: "Our top 10 Javascript frameworks to use",
            excerpt:
                  "JavaScript frameworks make development easy with extensive features and functionalities.",
            author: "Drew Cano ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Software Development",
                        styles: {
                              backgroundColor: "#ECFDF3",
                              textColor: "#027A48",
                        },
                  },

                  {
                        name: "Tools",
                        styles: {
                              backgroundColor: "#FDF2FA",
                              textColor: "#C11574",
                        },
                  },

                  {
                        name: "SaaS",
                        styles: {
                              backgroundColor: "#FDF2FA",
                              textColor: "#C11574",
                        },
                  },
            ],
      },

      {
            id: "10",
            image: "/assets/imgs/Blog10.png",
            title: "Podcast: Creating a better CX Community",
            excerpt:
                  "Starting a community doesn’t need to be complicated, but how do you get started?",
            author: "Drew Cano ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Podcasts",
                        styles: {
                              backgroundColor: "#F9F5FF",
                              textColor: "#6941C6",
                        },
                  },

                  {
                        name: "Customer Success",
                        styles: {
                              backgroundColor: "#F8F9FC",
                              textColor: "#363F72",
                        },
                  },
            ],
      },

      {
            id: "5",
            image: "/assets/imgs/Blog5.png",
            title: "Bill Walsh leadership lessons",
            excerpt:
                  "Like to know the secrets of transforming a 2-14 team into a 3x Super Bowl winning Dynasty?",
            author: "Olivia Rhye ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Leadership",
                        styles: {
                              backgroundColor: "#F9F5FF",
                              textColor: "#6941C6",
                        },
                  },

                  {
                        name: "Management",
                        styles: {
                              backgroundColor: "#F8F9FC",
                              textColor: "#363F72",
                        },
                  },
            ],
      },

      {
            id: "6",
            image: "/assets/imgs/Blog6.png",
            title: "PM mental models",
            excerpt:
                  "Mental models are simple expressions of complex processes or relationships.",
            author: "Demi WIlkinson ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Product",
                        styles: {
                              backgroundColor: "#F0F9FF",
                              textColor: "#026AA2",
                        },
                  },

                  {
                        name: "Research",
                        styles: {
                              backgroundColor: "#EEF4FF",
                              textColor: "#3538CD",
                        },
                  },

                  {
                        name: "Frameworks",
                        styles: {
                              backgroundColor: "#FFF6ED",
                              textColor: "#C4320A",
                        },
                  },
            ],
      },

      {
            id: "7",
            image: "/assets/imgs/Blog7.png",
            title: "What is Wireframing?",
            excerpt:
                  "Introduction to Wireframing and its Principles. Learn from the best in the industry.",
            author: "Candice Wu ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Design",
                        styles: {
                              backgroundColor: "#F9F5FF",
                              textColor: "#6941C6",
                        },
                  },

                  {
                        name: "Research",
                        styles: {
                              backgroundColor: "#EEF4FF",
                              textColor: "#3538CD",
                        },
                  },
            ],
      },

      {
            id: "8",
            image: "/assets/imgs/Blog8.png",
            title: "How collaboration makes us better designers",
            excerpt:
                  "Collaboration can make our teams stronger, and our individual designs better.",
            author: "Natali Craig ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Design",
                        styles: {
                              backgroundColor: "#F9F5FF",
                              textColor: "#6941C6",
                        },
                  },

                  {
                        name: "Research",
                        styles: {
                              backgroundColor: "#EEF4FF",
                              textColor: "#3538CD",
                        },
                  },
            ],
      },

      {
            id: "9",
            image: "/assets/imgs/Blog9.png",
            title: "Our top 10 Javascript frameworks to use",
            excerpt:
                  "JavaScript frameworks make development easy with extensive features and functionalities.",
            author: "Drew Cano ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Software Development",
                        styles: {
                              backgroundColor: "#ECFDF3",
                              textColor: "#027A48",
                        },
                  },

                  {
                        name: "Tools",
                        styles: {
                              backgroundColor: "#FDF2FA",
                              textColor: "#C11574",
                        },
                  },

                  {
                        name: "SaaS",
                        styles: {
                              backgroundColor: "#FDF2FA",
                              textColor: "#C11574",
                        },
                  },
            ],
      },

      {
            id: "10",
            image: "/assets/imgs/Blog10.png",
            title: "Podcast: Creating a better CX Community",
            excerpt:
                  "Starting a community doesn’t need to be complicated, but how do you get started?",
            author: "Drew Cano ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Podcasts",
                        styles: {
                              backgroundColor: "#F9F5FF",
                              textColor: "#6941C6",
                        },
                  },

                  {
                        name: "Customer Success",
                        styles: {
                              backgroundColor: "#F8F9FC",
                              textColor: "#363F72",
                        },
                  },
            ],
      },

      {
            id: "5",
            image: "/assets/imgs/Blog5.png",
            title: "Bill Walsh leadership lessons",
            excerpt:
                  "Like to know the secrets of transforming a 2-14 team into a 3x Super Bowl winning Dynasty?",
            author: "Olivia Rhye ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Leadership",
                        styles: {
                              backgroundColor: "#F9F5FF",
                              textColor: "#6941C6",
                        },
                  },

                  {
                        name: "Management",
                        styles: {
                              backgroundColor: "#F8F9FC",
                              textColor: "#363F72",
                        },
                  },
            ],
      },

      {
            id: "6",
            image: "/assets/imgs/Blog6.png",
            title: "PM mental models",
            excerpt:
                  "Mental models are simple expressions of complex processes or relationships.",
            author: "Demi WIlkinson ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Product",
                        styles: {
                              backgroundColor: "#F0F9FF",
                              textColor: "#026AA2",
                        },
                  },

                  {
                        name: "Research",
                        styles: {
                              backgroundColor: "#EEF4FF",
                              textColor: "#3538CD",
                        },
                  },

                  {
                        name: "Frameworks",
                        styles: {
                              backgroundColor: "#FFF6ED",
                              textColor: "#C4320A",
                        },
                  },
            ],
      },

      {
            id: "7",
            image: "/assets/imgs/Blog7.png",
            title: "What is Wireframing?",
            excerpt:
                  "Introduction to Wireframing and its Principles. Learn from the best in the industry.",
            author: "Candice Wu ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Design",
                        styles: {
                              backgroundColor: "#F9F5FF",
                              textColor: "#6941C6",
                        },
                  },

                  {
                        name: "Research",
                        styles: {
                              backgroundColor: "#EEF4FF",
                              textColor: "#3538CD",
                        },
                  },
            ],
      },

      {
            id: "8",
            image: "/assets/imgs/Blog8.png",
            title: "How collaboration makes us better designers",
            excerpt:
                  "Collaboration can make our teams stronger, and our individual designs better.",
            author: "Natali Craig ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Design",
                        styles: {
                              backgroundColor: "#F9F5FF",
                              textColor: "#6941C6",
                        },
                  },

                  {
                        name: "Research",
                        styles: {
                              backgroundColor: "#EEF4FF",
                              textColor: "#3538CD",
                        },
                  },
            ],
      },

      {
            id: "9",
            image: "/assets/imgs/Blog9.png",
            title: "Our top 10 Javascript frameworks to use",
            excerpt:
                  "JavaScript frameworks make development easy with extensive features and functionalities.",
            author: "Drew Cano ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Software Development",
                        styles: {
                              backgroundColor: "#ECFDF3",
                              textColor: "#027A48",
                        },
                  },

                  {
                        name: "Tools",
                        styles: {
                              backgroundColor: "#FDF2FA",
                              textColor: "#C11574",
                        },
                  },

                  {
                        name: "SaaS",
                        styles: {
                              backgroundColor: "#FDF2FA",
                              textColor: "#C11574",
                        },
                  },
            ],
      },

      {
            id: "10",
            image: "/assets/imgs/Blog10.png",
            title: "Podcast: Creating a better CX Community",
            excerpt:
                  "Starting a community doesn’t need to be complicated, but how do you get started?",
            author: "Drew Cano ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Podcasts",
                        styles: {
                              backgroundColor: "#F9F5FF",
                              textColor: "#6941C6",
                        },
                  },

                  {
                        name: "Customer Success",
                        styles: {
                              backgroundColor: "#F8F9FC",
                              textColor: "#363F72",
                        },
                  },
            ],
      },

      {
            id: "5",
            image: "/assets/imgs/Blog5.png",
            title: "Bill Walsh leadership lessons",
            excerpt:
                  "Like to know the secrets of transforming a 2-14 team into a 3x Super Bowl winning Dynasty?",
            author: "Olivia Rhye ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Leadership",
                        styles: {
                              backgroundColor: "#F9F5FF",
                              textColor: "#6941C6",
                        },
                  },

                  {
                        name: "Management",
                        styles: {
                              backgroundColor: "#F8F9FC",
                              textColor: "#363F72",
                        },
                  },
            ],
      },

      {
            id: "6",
            image: "/assets/imgs/Blog6.png",
            title: "PM mental models",
            excerpt:
                  "Mental models are simple expressions of complex processes or relationships.",
            author: "Demi WIlkinson ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Product",
                        styles: {
                              backgroundColor: "#F0F9FF",
                              textColor: "#026AA2",
                        },
                  },

                  {
                        name: "Research",
                        styles: {
                              backgroundColor: "#EEF4FF",
                              textColor: "#3538CD",
                        },
                  },

                  {
                        name: "Frameworks",
                        styles: {
                              backgroundColor: "#FFF6ED",
                              textColor: "#C4320A",
                        },
                  },
            ],
      },

      {
            id: "7",
            image: "/assets/imgs/Blog7.png",
            title: "What is Wireframing?",
            excerpt:
                  "Introduction to Wireframing and its Principles. Learn from the best in the industry.",
            author: "Candice Wu ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Design",
                        styles: {
                              backgroundColor: "#F9F5FF",
                              textColor: "#6941C6",
                        },
                  },

                  {
                        name: "Research",
                        styles: {
                              backgroundColor: "#EEF4FF",
                              textColor: "#3538CD",
                        },
                  },
            ],
      },

      {
            id: "8",
            image: "/assets/imgs/Blog8.png",
            title: "How collaboration makes us better designers",
            excerpt:
                  "Collaboration can make our teams stronger, and our individual designs better.",
            author: "Natali Craig ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Design",
                        styles: {
                              backgroundColor: "#F9F5FF",
                              textColor: "#6941C6",
                        },
                  },

                  {
                        name: "Research",
                        styles: {
                              backgroundColor: "#EEF4FF",
                              textColor: "#3538CD",
                        },
                  },
            ],
      },

      {
            id: "9",
            image: "/assets/imgs/Blog9.png",
            title: "Our top 10 Javascript frameworks to use",
            excerpt:
                  "JavaScript frameworks make development easy with extensive features and functionalities.",
            author: "Drew Cano ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Software Development",
                        styles: {
                              backgroundColor: "#ECFDF3",
                              textColor: "#027A48",
                        },
                  },

                  {
                        name: "Tools",
                        styles: {
                              backgroundColor: "#FDF2FA",
                              textColor: "#C11574",
                        },
                  },

                  {
                        name: "SaaS",
                        styles: {
                              backgroundColor: "#FDF2FA",
                              textColor: "#C11574",
                        },
                  },
            ],
      },

      {
            id: "10",
            image: "/assets/imgs/Blog10.png",
            title: "Podcast: Creating a better CX Community",
            excerpt:
                  "Starting a community doesn’t need to be complicated, but how do you get started?",
            author: "Drew Cano ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Podcasts",
                        styles: {
                              backgroundColor: "#F9F5FF",
                              textColor: "#6941C6",
                        },
                  },

                  {
                        name: "Customer Success",
                        styles: {
                              backgroundColor: "#F8F9FC",
                              textColor: "#363F72",
                        },
                  },
            ],
      },

      {
            id: "5",
            image: "/assets/imgs/Blog5.png",
            title: "Bill Walsh leadership lessons",
            excerpt:
                  "Like to know the secrets of transforming a 2-14 team into a 3x Super Bowl winning Dynasty?",
            author: "Olivia Rhye ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Leadership",
                        styles: {
                              backgroundColor: "#F9F5FF",
                              textColor: "#6941C6",
                        },
                  },

                  {
                        name: "Management",
                        styles: {
                              backgroundColor: "#F8F9FC",
                              textColor: "#363F72",
                        },
                  },
            ],
      },

      {
            id: "6",
            image: "/assets/imgs/Blog6.png",
            title: "PM mental models",
            excerpt:
                  "Mental models are simple expressions of complex processes or relationships.",
            author: "Demi WIlkinson ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Product",
                        styles: {
                              backgroundColor: "#F0F9FF",
                              textColor: "#026AA2",
                        },
                  },

                  {
                        name: "Research",
                        styles: {
                              backgroundColor: "#EEF4FF",
                              textColor: "#3538CD",
                        },
                  },

                  {
                        name: "Frameworks",
                        styles: {
                              backgroundColor: "#FFF6ED",
                              textColor: "#C4320A",
                        },
                  },
            ],
      },

      {
            id: "7",
            image: "/assets/imgs/Blog7.png",
            title: "What is Wireframing?",
            excerpt:
                  "Introduction to Wireframing and its Principles. Learn from the best in the industry.",
            author: "Candice Wu ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Design",
                        styles: {
                              backgroundColor: "#F9F5FF",
                              textColor: "#6941C6",
                        },
                  },

                  {
                        name: "Research",
                        styles: {
                              backgroundColor: "#EEF4FF",
                              textColor: "#3538CD",
                        },
                  },
            ],
      },

      {
            id: "8",
            image: "/assets/imgs/Blog8.png",
            title: "How collaboration makes us better designers",
            excerpt:
                  "Collaboration can make our teams stronger, and our individual designs better.",
            author: "Natali Craig ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Design",
                        styles: {
                              backgroundColor: "#F9F5FF",
                              textColor: "#6941C6",
                        },
                  },

                  {
                        name: "Research",
                        styles: {
                              backgroundColor: "#EEF4FF",
                              textColor: "#3538CD",
                        },
                  },
            ],
      },

      {
            id: "9",
            image: "/assets/imgs/Blog9.png",
            title: "Our top 10 Javascript frameworks to use",
            excerpt:
                  "JavaScript frameworks make development easy with extensive features and functionalities.",
            author: "Drew Cano ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Software Development",
                        styles: {
                              backgroundColor: "#ECFDF3",
                              textColor: "#027A48",
                        },
                  },

                  {
                        name: "Tools",
                        styles: {
                              backgroundColor: "#FDF2FA",
                              textColor: "#C11574",
                        },
                  },

                  {
                        name: "SaaS",
                        styles: {
                              backgroundColor: "#FDF2FA",
                              textColor: "#C11574",
                        },
                  },
            ],
      },

      {
            id: "10",
            image: "/assets/imgs/Blog10.png",
            title: "Podcast: Creating a better CX Community",
            excerpt:
                  "Starting a community doesn’t need to be complicated, but how do you get started?",
            author: "Drew Cano ",
            date: " 1 Jan 2023",
            tags: [
                  {
                        name: "Podcasts",
                        styles: {
                              backgroundColor: "#F9F5FF",
                              textColor: "#6941C6",
                        },
                  },

                  {
                        name: "Customer Success",
                        styles: {
                              backgroundColor: "#F8F9FC",
                              textColor: "#363F72",
                        },
                  },
            ],
      },

];

export default initialPostsData;
