import { useState } from "react";
import { login } from "../api/auth";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await login(form);

      localStorage.setItem("token", res.data.token);

      alert("Đăng nhập thành công");

      navigate("/dashboard");
    } catch (error) {
      alert(error.response?.data?.message);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-slate-100">
      <div className="bg-white rounded-xl shadow-xl w-[400px] p-8">
        <h1 className="text-3xl font-bold mb-6 text-center">Đăng nhập</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            className="w-full border p-3 rounded-lg"
            placeholder="Email"
            type="email"
            value={form.email}
            onChange={(e) =>
              setForm({
                ...form,
                email: e.target.value,
              })
            }
          />

          <input
            className="w-full border p-3 rounded-lg"
            placeholder="Mật khẩu"
            type="password"
            value={form.password}
            onChange={(e) =>
              setForm({
                ...form,
                password: e.target.value,
              })
            }
          />

          <button className="w-full bg-blue-600 text-white rounded-lg p-3">
            Đăng nhập
          </button>
        </form>

        <p className="text-center mt-5">
          Chưa có tài khoản?
          <Link className="text-blue-600 ml-2" to="/register">
            Đăng ký
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
