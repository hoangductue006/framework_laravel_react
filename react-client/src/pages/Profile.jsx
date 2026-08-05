import { useEffect, useState } from "react";
import { profile, logout } from "../api/auth";
import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState({});

  useEffect(() => {
    profile().then((res) => {
      setUser(res.data);
    });
  }, []);

  const handleLogout = async () => {
    await logout();

    localStorage.removeItem("token");

    navigate("/login");
  };

  return (
    <div className="max-w-xl mx-auto mt-10">
      <div className="bg-white rounded-xl shadow-xl p-8">
        <div className="text-center">
          <img
            src="https://ui-avatars.com/api/?name=User"
            className="w-24 h-24 rounded-full mx-auto"
          />

          <h2 className="text-2xl font-bold mt-4">{user.name}</h2>

          <p className="text-gray-500">{user.email}</p>
        </div>

        <button
          onClick={handleLogout}
          className="w-full mt-8 bg-red-500 text-white p-3 rounded-lg"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Profile;
