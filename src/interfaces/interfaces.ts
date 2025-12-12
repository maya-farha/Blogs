export interface link {
      link: string;
      path: string;
}

export interface ThemeToggleProps {
      currentTheme: string;
      onToggle: (theme: string) => void;
}

export interface NavbarProps {
      logo: string;
      links: link[];
      onThemeChange: (theme: string) => void;
      currentTheme: string;

}

export interface TagColor {
      backgroundColor: string;
      textColor: string;
}

export interface Tag {
      name: string;
      styles: TagColor;
}

export interface ImagePayload {
      title?: string;
      url: string;
      alt: string;
      width?: number;
      height?: number;
      caption?: string;
}

export interface TextSegment {
      text: string;
      bold?: boolean;
      italic?: boolean;
      link?: boolean;
}


export interface ParagraphBlock {
      type: "paragraph";
      data: {
            segment: TextSegment[]
      };
}

export interface HeadingBlock {
      type: "heading";
      data: {
            text: string;
            level: 1 | 2 | 3 | 4 | 5 | 6;
            align?: "left" | "center" | "right";
      };
}

export interface ImageBlock {
      type: "image";
      data: ImagePayload;
}

export interface ListBlock {
      type: "list";
      data: {
            style: "unordered" | "ordered";
            items: string[];
      };
}


export type ContentBlock = ParagraphBlock | HeadingBlock | ImageBlock | ListBlock;

export interface Blog {
      id: string;
      image: string;
      title: string;
      excerpt: string;
      author: string;
      date: string;
      tags?: Tag[];
      content?: ContentBlock[];
}

export interface BlogCardProps {
      blog: Blog;
      horizontal?: boolean;
      className?: string;
      width?: string
}

export interface PostsState {
      items: Blog[];
}

export interface BlogState {
      items: Blog[];
      currentPage: number;
      itemsPerPage: number;
}

