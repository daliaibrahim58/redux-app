// src/index.js
import React from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { Store } from "./store";
import { Provider } from "react-redux";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { extendedApiSliceUsers } from "./features/users/usersSlice";
import { extendedApiSlicePosts } from "./features/posts/postsSlice";

Store.dispatch(extendedApiSliceUsers.endpoints.getUsers.initiate());
Store.dispatch(extendedApiSlicePosts.endpoints.getPosts.initiate());

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={Store}>
      <Router>
        <Routes>
          <Route path="/*" element={<App />} />
        </Routes>
      </Router>
    </Provider>
  </React.StrictMode>
);
