import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const SignUp=()=> {
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    useEffect(() => {
        const auth = localStorage.getItem("user")
        if(auth) {
            navigate("/")
        }
    })

    const colletData= async()=> {
        console.log(name,email,password);
        let result = await fetch("http://localhost:5000/register",{
            method:'post',
            body:JSON.stringify({name,email,password}),
            headers:{
                'Content-Type':'application/json'
            }
        })
        result  = await result.json()

        localStorage.setItem("user",JSON.stringify(result.result))
        localStorage.setItem("token",JSON.stringify(result.auth))

        if(result) {
            toast.success("User signed up successfully!");
            navigate('/')
        }
        console.log(result);
    }

    return(
        <div className="register">
            <h1>Register</h1>
            <input type="text" className="inputbox" placeholder="Enter Name" 
            value={name} onChange={(e)=>setName(e.target.value)}/>

            <input type="text" className="inputbox" placeholder="Enter Email"
            value={email} onChange={(e)=>setEmail(e.target.value)}/>

            <input type="text" className="inputbox" placeholder="Enter Password"
            value={password} onChange={(e)=>setPassword(e.target.value)}
            />
            <button onClick={colletData} className='appbutton' type="button">SignUp</button>
        </div>
    )
}
export default SignUp;