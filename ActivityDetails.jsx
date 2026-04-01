import { useParams, useNavigate } from "react-router";
import { useEffect, useState } from "react";
import { getAnActivity, deleteActivity } from "../api/activities";
import { useAuth } from "../auth/AuthContext";

export default function ActivityDetails() {
  const { activityId } = useParams();
  const navigate = useNavigate();
  const { token } = useAuth();

  const [activity, setActivity] = useState(null);

  useEffect(() => {
    getAnActivity(activityId).then(setActivity);
  }, [activityId]);

  if (!activity) return <p>Loading...</p>;

  const handleDelete = async () => {
    await deleteActivity(activityId, token);
    navigate("/activities");
  };

  return (
    <>
      <h2>{activity.name}</h2>
      <p>{activity.description}</p>
      <p>{activity.creatorName}</p>

      {token && <button onClick={handleDelete}>Delete</button>}
    </>
  );
}
