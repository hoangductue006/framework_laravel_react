import { useState } from "react";
import { login } from "../api/auth";


function Login(){

    const [form,setForm] = useState({
        email:"",
        password:""
    });


    const handleSubmit = async(e)=>{

        e.preventDefault();

        try{

            const res = await login(form);

            console.log(res.data);


            localStorage.setItem(
                "token",
                res.data.token
            );


            alert("Đăng nhập thành công");

        }
        catch(error){

            console.log(error.response.data);

        }

    };


    return(

        <form onSubmit={handleSubmit}>

            <input
                placeholder="Email"
                onChange={(e)=>setForm({
                    ...form,
                    email:e.target.value
                })}
            />


            <input
                type="password"
                placeholder="Password"
                onChange={(e)=>setForm({
                    ...form,
                    password:e.target.value
                })}
            />


            <button>
                Login
            </button>


        </form>

    )

}


export default Login;