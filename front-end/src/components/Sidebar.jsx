import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="h-150 w-48 shrink-0 bg-gray-200 p-5 flex flex-col">
      <h2 className="font-bold">Menu</h2>
      <Link to="/" className="mt-3 border-gray-300 border-b bg-red text-white">Dashboard</Link>
      <Link to="/about" className="mt-3 border-gray-300 border-b bg-red-500 text-white">About</Link>
      <Link to="/students" className="mt-3 border-gray-300 border-b bg-red-500 text-white">Students</Link>
      <Link to="/settings"className="mt-3 border-gray-300 border-b bg-red-500 text-white">Settings</Link>
      <Link to="/crash"className="mt-3 border-gray-300 border-b bg-red-500 text-white">Crash Test</Link>
      <Link to="/ai"className="mt-3 border-gray-300 border-b bg-red-500 text-white">AiChat</Link>


    </div>
  );
};

export default Sidebar;
