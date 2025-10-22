import { createEntityAdapter, createSelector } from "@reduxjs/toolkit";
import { apiSlice } from "../api/apiSlice";
import moment from "moment";

console.log(moment().toISOString()); // Debug

// == Entity Adapter ==
const postsAdapter = createEntityAdapter({
  sortComparer: (a, b) => b.date.localeCompare(a.date),
});
// == Entity Adapter ==

const initialState = postsAdapter.getInitialState({
  status: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
  count: 0,
});

// == Extended API Slice ==
export const extendedApiSlicePosts = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // == Get All Posts ==
    getPosts: builder.query({
      query: () => "posts",

      // == Transform Response ==
      transformResponse: (response) => {
        const loadedPosts = response.map((post) => {
          if (!post?.date) post.date = moment().toISOString();
          if (!post?.reactions)
            post.reactions = {
              thumbsUp: 0,
              wow: 0,
              heart: 0,
              rocket: 0,
              coffee: 0,
            };
          return post;
        });
        return postsAdapter.setAll(initialState, loadedPosts);
      },
      // == Transform Response ==

      // == Provides Tags ==
      providesTags: (res) =>
        res
          ? [
              { type: "Post", id: "LIST" },
              ...res.ids.map((id) => ({ type: "Post", id: id })),
            ]
          : [{ type: "Post", id: "LIST" }],
      // == Provides Tags ==
    }),
    // == Get All Posts ==

    // == Get Posts by User ID ==
    getPostsByUserId: builder.query({
      query: (userId) => `posts?userId=${userId}`,

      // == Transform Response ==
      transformResponse: (response) => {
        const posts = Array.isArray(response) ? response : response.posts || [];
        const loadedPosts = posts.map((post) => {
          if (!post?.date) post.date = moment().toISOString();
          if (!post?.reactions) {
            post.reactions = {
              thumbsUp: 0,
              wow: 0,
              heart: 0,
              rocket: 0,
              coffee: 0,
            };
          }
          return post;
        });
        return postsAdapter.setAll(initialState, loadedPosts);
      },

      // == Transform Response ==

      // == Provides Tags ==
      providesTags: (res) =>
        res?.ids
          ? [
              { type: "Post", id: "LIST" },
              ...res.ids.map((id) => ({ type: "Post", id })),
            ]
          : [{ type: "Post", id: "LIST" }],

      // == Provides Tags ==
    }),
    // == Get Posts by User ID ==

    // == Add Post ==
    addPost: builder.mutation({
      query: (initialPost) => ({
        url: "posts",
        method: "POST",
        body: {
          ...initialPost,
          userId: Number(initialPost.userId),
          date: moment().toISOString(),
          reactions: {
            thumbsUp: 0,
            wow: 0,
            heart: 0,
            rocket: 0,
            coffee: 0,
          },
        },
      }),
      // == Invalidates Tags ==
      invalidatesTags: [{ type: "Post", id: "LIST" }],
      // == Invalidates Tags ==
    }),
    // == Add Post ==

    // == Update Post ==
    updatePost: builder.mutation({
      query: (initialPost) => ({
        url: `posts/${initialPost.id}`,
        method: "PUT",
        body: {
          ...initialPost,
          date: moment().toISOString(),
        },
      }),
      // == Invalidates Tags ==
      invalidatesTags: (res, error, arg) => [
        { type: "Post", id: arg.id },
        { type: "Post", id: "LIST" }, // ✅ Force refetch of list
      ],

      // == Invalidates Tags ==
    }),
    // == Update Post ==

    // == Delete Post ==
    deletePost: builder.mutation({
      query: (id) => ({
        url: `posts/${id}`,
        method: "DELETE",
      }),
      // == Invalidates Tags ==
      invalidatesTags: (res, error, arg) => [
        { type: "Post", id: arg.id },
        { type: "Post", id: "LIST" },
      ],

      // == Invalidates Tags ==
    }),
    // == Delete Post ==

    // == Add Reaction ==
    addReaction: builder.mutation({
      query: ({ postId, reactions }) => ({
        url: `posts/${postId}`,
        method: "PATCH",
        body: { reactions },
      }),

      // == On Query Started ==
      async onQueryStarted(arg, { dispatch, queryFulfilled }) {
        const { postId, reactions } = arg;

        // == Optimistic Update ==
        const patchResult = dispatch(
          apiSlice.util.updateQueryData("getPosts", undefined, (draft) => {
            const post = draft.entities[postId];
            if (post) post.reactions = reactions;
          })
        );
        // == Optimistic Update ==

        // == Rollback on Failure ==
        try {
          await queryFulfilled;
        } catch {
          patchResult.undo();
        }
        // == Rollback on Failure ==
      },
      // == On Query Started ==
    }),
    // == Add Reaction ==
  }),
});
// == Extended API Slice ==

// == Export Hooks ==
export const {
  useGetPostsQuery,
  useGetPostsByUserIdQuery,
  useAddPostMutation,
  useUpdatePostMutation,
  useDeletePostMutation,
  useAddReactionMutation,
} = extendedApiSlicePosts;
// == Export Hooks ==

// == Selectors ==
export const selectPostsResult = extendedApiSlicePosts.endpoints.getPosts.select();

const selectPostsData = createSelector(
  selectPostsResult,
  (postsResult) => postsResult.data
);

export const {
  selectAll: AllPosts,
  selectById: selectPostById,
  selectIds: selectPostIds,
} = postsAdapter.getSelectors(
  (state) => selectPostsData(state) ?? initialState
);
// == Selectors ==
