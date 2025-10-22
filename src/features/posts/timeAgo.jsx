import moment from "moment";

const TimeAgo = ({ timestamp }) => {
  let timeAgo = "";

  if (timestamp) {
    // Create a moment object from timestamp
    const date = moment(timestamp);
    // Calculate how long ago from now (e.g., "5 minutes ago")
    timeAgo = date.fromNow();
  }

  return (
    <span title={timestamp}>
    &nbsp; <i>{timeAgo}</i>
    </span>
  );
};

export default TimeAgo;
