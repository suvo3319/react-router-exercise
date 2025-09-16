import { Link, Outlet } from "react-router-dom";

export const Dashboard = () => {
  return (
    <div>
      <ul>
        <li>
          <Link to="settings">Settings</Link>
        </li>
      </ul>
      <Outlet />
    </div>
  );
};
