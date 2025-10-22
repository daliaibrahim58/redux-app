import { useSelector } from "react-redux";
import { selectPostById } from "./postsSlice";
import PostAuthor from "./postAuthor";
import TimeAgo from "./timeAgo";
import ReactionButtons from "./reactionButtons";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";

const SinglePostPage = () => {
  // Retrieve postId
  const { postId } = useParams();
  // == Retrieve postId ==

  // useSelectors
  const post = useSelector((state) => selectPostById(state, postId));
  // == useSelectors ==

  if (!post) {
    return (
      <section
        style={{
          margin: "200px auto 0 auto",
          width: "100vw", // ✅ مهم
          textAlign: "center",
        }}
      >
        <h2>Post not found!</h2>
      </section>
    );
  }

  return (
    <article
      style={{
        border: "1px solid #000",
        padding: "20px",
        margin: "120px auto 0 auto",
        width: "60%",
      }}
    >
      <h3>{post?.title}</h3>
      <p>{post?.body?.substring(0, 100)}</p>
      <p className="postCredit">
        <Link to={`/posts/edit/${post.id}`}>Edit Post &nbsp;</Link>
        <PostAuthor userId={post?.userId} />
        <TimeAgo timestamp={post?.date} />
      </p>
      <ReactionButtons post={post} />
    </article>
  );
};

export default SinglePostPage;
