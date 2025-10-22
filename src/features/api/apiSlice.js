// src/features/api/apiSlice.jsx (or .js)
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"; // 🔁 notice `/react`

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: "https://jsonplaceholder.typicode.com/" }),
  tagTypes: ['Post', 'User'],
  endpoints: () => ({}), // no endpoints here
});
