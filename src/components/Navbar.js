import { NavLink } from "react-router-dom";

export const Navbar = ({ isLoggedIn }) => {
  return (
    <div className="nav">
      <NavLink to="/">Home</NavLink>
      <NavLink to="about">About</NavLink>
      <NavLink to="contacts">Contacts</NavLink>
      <NavLink to="users">Users</NavLink>
      <NavLink to="dashboard">Dashboard</NavLink>
      <NavLink to="profile">Profile</NavLink>
      {!isLoggedIn && <NavLink to="login">Login</NavLink>}
    </div>
  );
};
