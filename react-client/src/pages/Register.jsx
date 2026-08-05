import { useState } from "react";
import { register } from "../api/auth";


function Register(){

    const [form,setForm] = useState({
        name:"",
        email:"",
        password:""
    });


    const handleSubmit = async(e)=>{

        e.preventDefault();


        try{

            const res = await register(form);

            console.log(res.data);

            alert("Đăng ký thành công");

        }
        catch(error){

            console.log(error);

        }

    };


    return(
        <form onSubmit={handleSubmit}>

            <input
                placeholder="Name"
                onChange={(e)=>setForm({
                    ...form,
                    name:e.target.value
                })}
            />


            <input
                placeholder="Email"
                onChange={(e)=>setForm({
                    ...form,
                    email:e.target.value
                })}
            />


            <input
                placeholder="Password"
                type="password"
                onChange={(e)=>setForm({
                    ...form,
                    password:e.target.value
                })}
            />


            <button>
                Register
            </button>

        </form>
    )

}


export default Register;