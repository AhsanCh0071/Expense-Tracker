import "./App.css";
import React, { useContext } from "react";
import { Route, Routes, Navigate, Link } from "react-router-dom";
import AuthContext from "./context/AuthContext";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Analytics from "./pages/Analytics";
import Dashboard from "./pages/Dashboard";

function App() {
  const { user, logout } = useContext(AuthContext);

  const PrivateRoute = ({ children }) => {
    return user ? children : <Navigate to={"/login"} />;
  };
  return (
    <>
      <div className="min-h-screen bg-gray-100">
        {user && (
          <nav className="bg-indigo-500 text-white p-4 flex justify-between">
            <div className="flex gap-4">
              <Link to="/dashboard">Dashboard</Link>
              <Link to="/analytics">Analytics</Link>
            </div>
            <button className="bg-red-500 px-3 py-1 rounded" onClick={logout}>
              Logout
            </button>
          </nav>
        )}

        <div className="p-6">
          <Routes>
            <Route
              path="/"
              element={
                user ? <Navigate to="/dashboard" /> : <Navigate to="/login" />
              }
            />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route
              path="/dashboard"
              element={
                <PrivateRoute>
                  <Dashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/analytics"
              element={
                <PrivateRoute>
                  <Analytics />
                </PrivateRoute>
              }
            />
          </Routes>
        </div>
      </div>
    </>
  );
}

export default App;
