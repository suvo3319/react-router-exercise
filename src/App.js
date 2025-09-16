import "./App.css";
import { Route, Routes } from "react-router-dom";
import { Home } from "./components/Home";
import { About } from "./components/About";
import { Contacts } from "./components/Contacts";
import { Navbar } from "./components/Navbar";
import { Users } from "./components/Users";
import { UserDetails } from "./components/UserDetails";
import { Dashboard } from "./components/Dashboard";
import { Profile } from "./components/Profile";
import { Settings } from "./components/Settings";
import { useState } from "react";
import { Login } from "./components/Login";
import { ProtectedRoute } from "./components/ProtectedRoute";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  return (
    <>
      <Navbar isLoggedIn={isLoggedIn} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="contacts" element={<Contacts />} />
        <Route path="users" element={<Users />}>
          <Route path=":userId" element={<UserDetails />} />
        </Route>
        <Route path="dashboard" element={<Dashboard />}>
          <Route path="settings" element={<Settings />} />
        </Route>
        <Route
          path="profile"
          element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <Profile setIsLoggedIn={setIsLoggedIn} />
            </ProtectedRoute>
          }
        />
        <Route path="login" element={<Login setIsLoggedIn={setIsLoggedIn} />} />
      </Routes>
    </>
  );
}

export default App;
