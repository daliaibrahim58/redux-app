import "./App.css";
import PostsLists from "./features/posts/postsLists";
import AddPostsForm from "./features/posts/addPostsForm";
import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/layout";
import SinglePostPage from "./features/posts/singlePostPage";
import EditPostForm from "./features/posts/editPostForm";
import UsersList from "./features/users/usersList";
import UserPage from "./features/users/userPage";

function App() {
  // console.log("Hi! App"); // Debug
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<PostsLists />} />
        {/* Posts */}
        <Route path="posts">
          <Route index element={<AddPostsForm />} />
          <Route path=":postId" element={<SinglePostPage />} />
          <Route path="edit/:postId" element={<EditPostForm />} />
        </Route>
        {/*==== Posts ====*/}
        {/* Users */}
        <Route path="users">
          <Route index element={<UsersList />} />
          <Route path=":userId" element={<UserPage />} />
        </Route>
        {/*===== Users ====*/}
        {/* Catch all - replace with 404 component if you want */}
        <Route path="*" element={<Navigate to="/" replace />} />{" "}
        {/* replace mean : replace the error page (path) with will nav (/) in stack so user when go back wil not go to error page*/}
      </Route>
    </Routes>
  );
}

// 10:40

export default App;
