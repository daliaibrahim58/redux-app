import { useSelector } from "react-redux";
import { selectPostIds } from "./postsSlice";
import PostsExcerpts from "./postsExcerpts";
import { useGetPostsQuery } from "./postsSlice";

const PostsLists = () => {
  const { isLoading, isError, isSuccess, error } = useGetPostsQuery();
  // UseSelectors
  const postsIds = useSelector(selectPostIds);
  // console.log(posts); // Debug
  // == useSelectors ==

  let content;
  if (isLoading) content = <p>Loading...</p>;
  else if (isError) content = <p>{error?.error}</p>;
  else if (isSuccess) {
    // UI
    content = postsIds.map((postId) => {
      return <PostsExcerpts key={postId} postId={postId} />;
      // == UI ==
    });
  }

  return <section className="custom-section">{content}</section>;
};

export default PostsLists;
