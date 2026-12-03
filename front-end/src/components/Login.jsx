import { useState } from "react";
import { loginStudent } from "../services/studentApi";
 
function Login() {
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try{
      const response = await loginStudent({
        email: email,
        password: password
      });
      alert(response.message);


    }catch(error){
      alert(error.response?.data?.message || error.message);
    }
  }
  return (
    <form onSubmit={handleLogin}>
      <h2>Student Login</h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button type="Submit">Login</button>
    </form>
  )
  }

  export default Login;










// const Login = () => {
//   return (
//     <div>
//       <h1 className="text-xl font-bold justify-end">Login</h1>
//       <p className="text-gray-600 justify-end">Please enter your credentials to log in.</p>

//     </div>
//   )
// }


