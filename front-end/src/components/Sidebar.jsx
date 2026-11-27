import { DivideSquare } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="h-150 w-48 shrink-0 bg-gray-200 p-5 flex flex-col">
      <h2 className="font-bold">Menu</h2>
      <Link to="/" className="mt-3">Dashboard</Link>
      <Link to="/about" className="mt-3">About</Link>
      <Link to="/students" className="mt-3">Students</Link>
      <Link to="/settings"className="mt-3">Settings</Link>


    </div>
  );
};

export default Sidebar;
