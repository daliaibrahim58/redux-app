import { useGetUsersQuery } from "./usersSlice";
import { useSelector } from "react-redux";
import { selectAllUsers } from "./usersSlice";
import { Link } from "react-router-dom";

const UsersList = () => {
  const { isLoading, isError, error } = useGetUsersQuery();
  const users = useSelector(selectAllUsers);

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error: {error?.message}</p>;

  const renderedUsers = users.map((user) => {
    return (
      <li key={user.id} style={{ marginBottom: "7px" }}>
        <Link to={`/users/${user.id}`}>{user.name}</Link>
      </li>
    );
  });

  return (
    <section style={{ padding: "30px", marginLeft: "30px" }}>
      <h2 style={{ marginBottom: "12px" }}>Users</h2>
      <ul style={{ marginLeft: "5px" }}>{renderedUsers}</ul>
    </section>
  );
};

export default UsersList;
