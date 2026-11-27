import { useState,useEffect} from 'react'

const UserInput = () => {
    const [Name, setName] = useState("");
    useEffect(() => {
        console.log("Name Updated");
    }, [Name]);
  return (
    <div className="w-52 shrink-0 p-4">
      <h3>User Input</h3>
      <input 
      type="text" 
      value={Name} 
      onChange={(t) => setName(t.target.value)}
      placeholder='Please Enter Value'
    />
    <p>Welcome {Name} </p>
    </div>
  )
}

export default UserInput