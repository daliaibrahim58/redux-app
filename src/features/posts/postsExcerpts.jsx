import PostAuthor from "./postAuthor";
import TimeAgo from "./timeAgo";
import ReactionButtons from "./reactionButtons";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectPostById } from "./postsSlice";
// import React from "react";

const PostsExcerpts = ({ postId }) => {
  // useSelectors
  const post = useSelector((state) => selectPostById(state, postId));
  // == useSelectors ==

  return (
    <article
      style={{
        border: "1px solid #000",
        padding: "10px",
        marginBottom: "15px",
      }}
    >
      <h2>{post?.title}</h2>
      <p>{post?.body?.substring(0, 100)}</p>
      <p className="postCredit">
        <Link to={`/posts/${postId}`}>View Post &nbsp;</Link>
        <PostAuthor userId={post?.userId} />
        <TimeAgo timestamp={post?.date} />
      </p>
      <ReactionButtons post={post} />
    </article>
  );
};

// PostsExcerpts = React.memo(PostsExcerpts);
export default PostsExcerpts;
