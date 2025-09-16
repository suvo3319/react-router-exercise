import { useParams } from "react-router-dom";

export const UserDetails = () => {
  const { userId } = useParams();
  return (
    <>
      <h1>User Id : {userId}</h1>
    </>
  );
};
