import { useGetUsersQuery } from "../users/usersSlice";
import { Link } from "react-router-dom";

const PostAuthor = ({ userId }) => {
  const { data: users } = useGetUsersQuery();

  // users is an entity object, not an array
  const author = users?.entities?.[userId];

  return (
    <span>
      by&nbsp;
      {author ? (
        <Link to={`/users/${userId}`}>{author?.name}</Link>
      ) : (
        "Unknown author"
      )}
    </span>
  );
};

export default PostAuthor;
