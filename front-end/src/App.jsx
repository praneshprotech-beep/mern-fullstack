import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";
import DashBoard from "./pages/DashBoard";
// import { Login } from "./pages/Login";
// import Counter from "./components/Counter";
// import UserInput from "./components/UserInput";
import StudentCard from "./components/StudentCard";
import { Route,Routes } from "react-router-dom";
import About from "./components/About"
import Students from "./components/Students"
import Settings from "./components/Settings"
import File from "./components/File"
import Edit from "./components/Edit"
import Help from "./components/Help" 
import Login from "./components/Login"
import Logout from "./components/Logout"  
import Crash from "./pages/Crash"
import Register from "./pages/Register"
import AiChat from "./components/AiChat"

const App = () => {
  return (
    <div>
      <Navbar />
      <div className="flex flex-wrap 2xl:flex-nowrap">
        <Sidebar />
        <Routes>
          <Route path="/" element={<DashBoard />} />
          <Route path="/about" element={<About />} />
          <Route path="/students" element={<Students />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/file" element={<File />} />
          <Route path="/edit" element={<Edit />} />
          <Route path="/help" element={<Help />} />
          <Route path="/login" element={<Login />} />
          <Route path="/logout" element={<Logout />} />
          <Route path="/logout" element={<Logout />} />
          <Route path="/register" element={<Register />} />
          <Route path="/ai" element={<AiChat />} />

        </Routes>
  
        {/* <Counter />
        <Login />
        <UserInput />*/}
        <StudentCard /> 
      </div>
      <Footer />
    </div>
  );
};

export default App;