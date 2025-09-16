import { useNavigate } from "react-router-dom";

export const Login = ({ setIsLoggedIn }) => {
  const navigate = useNavigate();
  const handleLogin = () => {
    setIsLoggedIn(true);
    navigate("/profile");
  };
  return (
    <>
      <h1>Log in Page</h1>
      <button onClick={handleLogin}>Log in</button>
    </>
  );
};
