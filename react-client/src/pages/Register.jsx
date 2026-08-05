import { useState } from "react";
import { register } from "../api/auth";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await register(form);

      alert("Đăng ký thành công");

      navigate("/login");
    } catch (error) {
      alert(error.response?.data?.message);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-slate-100">
      <div className="bg-white w-[450px] rounded-xl shadow-xl p-8">
        <h1 className="text-3xl font-bold mb-6 text-center">Đăng ký</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            className="w-full border p-3 rounded-lg"
            placeholder="Tên"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            className="w-full border p-3 rounded-lg"
            placeholder="Email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <input
            className="w-full border p-3 rounded-lg"
            placeholder="Mật khẩu"
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          <input
            className="w-full border p-3 rounded-lg"
            placeholder="Nhập lại mật khẩu"
            type="password"
            value={form.password_confirmation}
            onChange={(e) =>
              setForm({
                ...form,
                password_confirmation: e.target.value,
              })
            }
          />

          <button className="w-full bg-blue-600 text-white rounded-lg p-3 hover:bg-blue-700">
            Đăng ký
          </button>
        </form>

        <p className="mt-5 text-center">
          Đã có tài khoản?
          <Link to="/login" className="text-blue-600 ml-2">
            Đăng nhập
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
