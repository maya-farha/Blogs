import { createSlice, type PayloadAction, createSelector } from "@reduxjs/toolkit"; // 1. إضافة createSelector
import initialPostsData from "../../Data/Data";
import type { BlogState } from "../../interfaces/interfaces";
import type { RootState } from "../Store/Store";

const initialState: BlogState = {
      items: initialPostsData,
      currentPage: 1,
      itemsPerPage: 6,
};

const blogSlice = createSlice({
      name: "blog",
      initialState,
      reducers: {
            setPage: (state, action: PayloadAction<number>) => {
                  state.currentPage = action.payload;
            },

            nextPage: (state) => {
                  const totalPages = Math.ceil(state.items.length / state.itemsPerPage);
                  if (state.currentPage < totalPages) {
                        state.currentPage += 1;
                  }
            },

            prevPage: (state) => {
                  if (state.currentPage > 1) {
                        state.currentPage -= 1;
                  }
            },
      },
});

export const { setPage, nextPage, prevPage } = blogSlice.actions;
const selectBlogState = (state: RootState) => state.blog;

export const selectPaginatedBlogs = createSelector(
      [selectBlogState],
      (blog) => {
            const { items, currentPage, itemsPerPage } = blog;

            const startIndex = (currentPage - 1) * itemsPerPage;
            const endIndex = startIndex + itemsPerPage;

            const itemsToPaginate = items.slice(4);

            return {
                  currentBlogs: itemsToPaginate.slice(startIndex, endIndex),
                  totalPages: Math.ceil(items.length / itemsPerPage) - 1,
                  currentPage,
            };
      }
);

export const selectAllBlogs = (state: RootState) => state.blog.items;

export default blogSlice.reducer;