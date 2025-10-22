import { useState } from "react";
import Button from "@mui/material/Button";
import { selectAllUsers } from "../users/usersSlice";
import { useNavigate } from "react-router-dom";
import { useAddPostMutation } from "./postsSlice";
import { useSelector } from "react-redux";

const AddPostsForm = () => {
  // useNavigate
  const navigate = useNavigate();
  // == useNavigate ==

  // functions from hooks
  const [addNewPost, { isLoading }] = useAddPostMutation();
  // == functions from hooks ==

  // useStates
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [userId, setUserId] = useState("");
  // == useStates ==

  const users = useSelector(selectAllUsers);

  // UI

  const usersOptions = users.map((user) => {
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
  const handleAuthorChange = (e) => setUserId(e.target.value);

  async function onSavePostClicked() {
    if (canSave) {
      try {
        await addNewPost({ title, body: content, userId }).unwrap();
        setTitle("");
        setContent("");
        setUserId("");
        navigate("/");
      } catch (error) {
        console.log("Failed to save the post ", error);
      }
    }
  }

  // == Functions ==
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
        <select name="postAuthor" id="postAuthor" onChange={handleAuthorChange}>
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
      </form>
    </section>
  );
};

export default AddPostsForm;
