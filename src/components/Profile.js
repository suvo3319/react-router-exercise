export const Profile = ({ setIsLoggedIn }) => {
  return (
    <>
      <h2>Welcome to your Profile 🎉</h2>
      <p>This is a protected page. Only logged-in users can see it.</p>
      <button onClick={() => setIsLoggedIn(false)}>Log out</button>
    </>
  );
};
