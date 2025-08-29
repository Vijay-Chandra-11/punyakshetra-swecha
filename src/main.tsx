import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import App from './App.tsx';
import Index from "./pages/Index";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Upload from "./pages/Upload";
import Explore from "./pages/Explore";
import NotFound from "./pages/NotFound";
import SettingsPage from "./pages/Settings"; // Import the new Settings page
import './index.css';

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Index /> },
      { path: "login", element: <Login /> },
      { path: "register", element: <Login /> },
      { path: "dashboard", element: <Dashboard /> },
      { path: "home", element: <Navigate to="/dashboard" replace /> },
      { path: "upload", element: <Upload /> },
      { path: "explore", element: <Explore /> },
      // Add the new route for the settings page
      { path: "Settings", element: <SettingsPage /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
);

