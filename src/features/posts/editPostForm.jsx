import { useState } from "react";
import Button from "@mui/material/Button";
import { selectAllUsers } from "../users/usersSlice";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { selectPostById } from "./postsSlice";
import { useParams } from "react-router-dom";
import { useUpdatePostMutation, useDeletePostMutation } from "./postsSlice";
// import { fetchPosts } from "./postsSlice";

const EditPostForm = () => {
  // Retrieve postId
  const { postId } = useParams();
  // == Retrieve postId ==

  // useNavigate
  const navigate = useNavigate();
  // == useNavigate ==

  // api hooks
  const [updatePost, { isLoading }] = useUpdatePostMutation();
  const [deletePost] = useDeletePostMutation();
  // == api hooks ==

  // useSelectors
  const post = useSelector((state) => selectPostById(state, postId));
  // == useSelectors ==

  const users = useSelector(selectAllUsers);

  // useStates
  const [title, setTitle] = useState(post ? post.title : "");
  const [content, setContent] = useState(post ? post.body : "");
  const [userId, setUserId] = useState(post ? post.userId : "");

  // == useStates ==

  // UI

  const usersOptions = users?.map((user) => {
    return (
      <option value={user.id} key={user.id}>
        {user.name}
      </option>
    );
  });
  // == UI ==

  const canSave = [title, content, userId].every(Boolean) && !isLoading;

  // Functions
  const handleTitleChange = (e) => setTitle(e.target.value);
  const handleContentChange = (e) => setContent(e.target.value);
  const handleAuthorChange = (e) => setUserId(Number(e.target.value));

  async function onSavePostClicked() {
    if (canSave) {
      try {
        await updatePost({
          id: postId,
          title,
          body: content, // ✅ Rename `content` to `body`
          userId,
          reactions: post.reactions,
        }).unwrap();
        navigate(`/posts/${postId}`);
        setTitle("");
        setContent("");
        setUserId("");
      } catch (error) {
        console.log("Failed to save the post ", error);
      }
    }
  }

  async function onDeletePostClicked() {
    try {
      await deletePost(postId).unwrap();
      setTitle("");
      setContent("");
      setUserId("");
      // await dispatch(fetchPosts());
      navigate("/");
    } catch (error) {
      console.log("Failed to delete post ", error);
    }
  }

  // == Functions ==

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
    <section
      style={{ margin: "30px auto 0 auto", padding: "20px", width: "60%" }}
    >
      <h2>Add a New Post</h2>
      <form
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <label htmlFor="postTitle">Post Title:</label>
        <input
          type="text"
          id="postTitle"
          name="postTitle"
          value={title}
          onChange={handleTitleChange}
          style={{ padding: "7px" }}
        />

        <label htmlFor="postAuthor">Author:</label>
        <select
          name="postAuthor"
          defaultValue={userId}
          id="postAuthor"
          onChange={handleAuthorChange}
        >
          <option value=""></option>
          {usersOptions}
        </select>

        <label htmlFor="postContent">Content:</label>
        <textarea
          id="postContent"
          name="postContent"
          value={content}
          onChange={handleContentChange}
          style={{ padding: "7px" }}
        />

        <Button
          variant="outlined"
          type="button"
          onClick={onSavePostClicked}
          sx={{ marginTop: "20px" }}
          disabled={!canSave}
        >
          Save Post
        </Button>

        <Button
          variant="outlined"
          type="button"
          onClick={onDeletePostClicked}
          sx={{ marginTop: "20px" }}
          disabled={!canSave}
        >
          Delete Post
        </Button>
      </form>
    </section>
  );
};

export default EditPostForm;
