import { Link } from "react-router-dom";
function Navbar() {
  return (
    <nav  className="relative flex w-full items-center justify-between bg-blue-500 px-4 py-3 text-white">
      <h1 className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-xl font-bold">Student Management System</h1>
      <div className="flex items-center gap-3 text-xl">
      <Link to="/file" className="  border-2  bg-black px-1 ">File</Link>
      <Link to="/edit" className="  border-2 bg-black px-1">Edit</Link>
      <Link to="/help"className="  border-2 bg-black px-1">Help</Link>
     </div>
     <div className="flex items-center gap-3 text-xl">
      <Link to="/login" className="  border-2 bg-yellow-500 px-1">Login</Link>
      <Link to="/logout" className="  border-2 bg-yellow-500 px-1">Logout</Link>
      <Link to="/register" className="  border-2 bg-yellow-500 px-1">Register</Link>
      </div>
    </nav>
  );
}

export default Navbar;
