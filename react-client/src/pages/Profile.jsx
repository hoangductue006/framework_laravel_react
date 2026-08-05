import { useEffect,useState } from "react";
import api from "../api/axios";


function Profile(){

    const [user,setUser] = useState(null);


    useEffect(()=>{

        api.get("/user")
        .then(res=>{

            setUser(res.data);

        })
        .catch(err=>{

            console.log(err);

        });


    },[]);


    return(
        <div>

            <h1>Thông tin User</h1>

            {
                user && (
                    <>
                        <p>
                            Name: {user.name}
                        </p>

                        <p>
                            Email: {user.email}
                        </p>

                        <p>
                            Role: {user.role}
                        </p>
                    </>
                )
            }

        </div>
    )

}


export default Profile;