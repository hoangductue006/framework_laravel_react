function Dashboard() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

      <div className="grid grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-gray-500">Products</p>

          <h2 className="text-4xl font-bold mt-2">15</h2>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-gray-500">Users</p>

          <h2 className="text-4xl font-bold mt-2">8</h2>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-gray-500">Orders</p>

          <h2 className="text-4xl font-bold mt-2">120</h2>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-gray-500">Revenue</p>

          <h2 className="text-4xl font-bold mt-2 text-green-600">50M</h2>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow mt-8 p-6">
        <h2 className="text-xl font-bold mb-4">Xin chào 👋</h2>

        <p className="text-gray-600">
          Đây là trang Dashboard quản trị. Sau này chúng ta sẽ hiển thị:
        </p>

        <ul className="list-disc ml-6 mt-4 space-y-2">
          <li>Tổng số sản phẩm</li>
          <li>Tổng số người dùng</li>
          <li>Doanh thu</li>
          <li>Biểu đồ thống kê</li>
          <li>Sản phẩm mới nhất</li>
        </ul>
      </div>
    </div>
  );
}

export default Dashboard;
