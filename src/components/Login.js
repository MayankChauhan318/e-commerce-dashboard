import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
const Login=()=> {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    useEffect(()=>{
        const auth= localStorage.getItem("user")
        if(auth){
            navigate("/")
        }
    },[])


   const handleLogin=async()=> {
    let result = await fetch('http://localhost:5000/login',{
        method:'post',
        body: JSON.stringify({email,password}),
        headers:{
            'Content-Type': 'application/json'
        }
    });
    result = await result.json();
    if(result.auth) {
        localStorage.setItem("user",JSON.stringify(result.user))
        localStorage.setItem("token",JSON.stringify(result.auth))
        toast.success("User Login  successfully!");
        navigate("/")

    }else {
        alert("Please enter correct details")
    }
   }

    return(
        <div className="login">
        <input type="text" className="inputbox" placeholder="Enter Email"
        value={email} onChange={(e)=>setEmail(e.target.value)}/>

        <input type="text" className="inputbox" placeholder="Enter Password"
        value={password} onChange={(e)=>setPassword(e.target.value)}
        />
        <button onClick={handleLogin} className='appbutton' type="button">Login</button>
    </div>
    )
}
export default Login;