import { useEffect, useState } from "react";
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../api/product";

function Products() {
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const [lastPage, setLastPage] = useState(1);
  const [editId, setEditId] = useState(null);

  const [showModal, setShowModal] = useState(false);

  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
  });

  const loadProducts = (page = 1) => {
    getProducts(page).then((res) => {
      setProducts(res.data.data);

      setCurrentPage(res.data.meta.current_page);

      setLastPage(res.data.meta.last_page);
    });
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        await updateProduct(editId, form);

        alert("Cập nhật sản phẩm thành công");
      } else {
        await createProduct(form);

        alert("Thêm sản phẩm thành công");
      }

      setForm({
        name: "",
        price: "",
        description: "",
      });

      setEditId(null);

      setShowModal(false);

      loadProducts();
    } catch (error) {
      console.log(error.response?.data);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Bạn có chắc muốn xóa?")) {
      return;
    }

    try {
      await deleteProduct(id);

      alert("Xóa thành công");

      loadProducts();
    } catch (error) {
      console.log(error.response?.data);
    }
  };

  const handleEdit = (product) => {
    setEditId(product.id);

    setForm({
      name: product.name,

      price: product.price,

      description: product.description,
    });

    setShowModal(true);
  };

  const openCreate = () => {
    setEditId(null);

    setForm({
      name: "",

      price: "",

      description: "",
    });

    setShowModal(true);
  };
  const changePage = (page) => {
    loadProducts(page);
  };
  return (
    <div>
      {/* Header */}

      <div
        className="
        flex
        justify-between
        items-center
        mb-6
      "
      >
        <h1
          className="
          text-3xl
          font-bold
        "
        >
          Products
        </h1>

        <div className="flex gap-3">
          <span
            className="
            bg-slate-700
            text-white
            px-4
            py-2
            rounded-lg
          "
          >
            Tổng: {products.length}
          </span>

          <button
            onClick={openCreate}
            className="
              bg-blue-600
              text-white
              px-4
              py-2
              rounded-lg
              hover:bg-blue-700
            "
          >
            + Thêm sản phẩm
          </button>
        </div>
      </div>

      {/* Table */}

      <div
        className="
        bg-white
        rounded-xl
        shadow
        overflow-hidden
      "
      >
        <table
          className="
          w-full
        "
        >
          <thead
            className="
            bg-slate-800
            text-white
          "
          >
            <tr>
              <th className="p-4 text-left">ID</th>

              <th className="p-4 text-left">Tên</th>

              <th className="p-4 text-left">Giá</th>

              <th className="p-4 text-left">Mô tả</th>

              <th className="p-4 text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product) => (
              <tr
                key={product.id}
                className="
                    border-b
                    hover:bg-gray-100
                  "
              >
                <td className="p-4">{product.id}</td>

                <td
                  className="
                    p-4
                    font-semibold
                  "
                >
                  {product.name}
                </td>

                <td
                  className="
                    p-4
                    text-green-600
                  "
                >
                  {Number(product.price).toLocaleString()} đ
                </td>

                <td className="p-4">{product.description}</td>

                <td className="p-4">
                  <button
                    onClick={() => handleEdit(product)}
                    className="
                        bg-yellow-400
                        px-3
                        py-1
                        rounded
                        mr-2
                      "
                  >
                    Sửa
                  </button>

                  <button
                    onClick={() => handleDelete(product.id)}
                    className="
                        bg-red-500
                        text-white
                        px-3
                        py-1
                        rounded
                      "
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div
          className="
    flex
    justify-center
    gap-2
    mt-6
"
        >
          {Array.from({ length: lastPage }, (_, index) => index + 1).map(
            (page) => (
              <button
                key={page}
                onClick={() => changePage(page)}
                className={`
        px-4
        py-2
        rounded
        ${currentPage === page ? "bg-blue-600 text-white" : "bg-gray-200"}
    `}
              >
                {page}
              </button>
            ),
          )}
        </div>
      </div>

      {/* Modal */}

      {showModal && (
        <div
          className="
            fixed
            inset-0
            bg-black/50
            flex
            items-center
            justify-center
          "
        >
          <div
            className="
              bg-white
              w-[400px]
              rounded-xl
              p-6
              shadow-xl
            "
          >
            <h2
              className="
                text-xl
                font-bold
                mb-4
              "
            >
              {editId ? "Cập nhật sản phẩm" : "Thêm sản phẩm"}
            </h2>

            <form onSubmit={handleSubmit}>
              <input
                className="
                    w-full
                    border
                    p-2
                    rounded
                    mb-3
                  "
                placeholder="Tên sản phẩm"
                value={form.name}
                onChange={(e) =>
                  setForm({
                    ...form,

                    name: e.target.value,
                  })
                }
              />

              <input
                className="
                    w-full
                    border
                    p-2
                    rounded
                    mb-3
                  "
                placeholder="Giá"
                value={form.price}
                onChange={(e) =>
                  setForm({
                    ...form,

                    price: e.target.value,
                  })
                }
              />

              <textarea
                className="
                    w-full
                    border
                    p-2
                    rounded
                    mb-3
                  "
                placeholder="Mô tả"
                value={form.description}
                onChange={(e) =>
                  setForm({
                    ...form,

                    description: e.target.value,
                  })
                }
              />

              <div
                className="
                  flex
                  justify-end
                  gap-3
                "
              >
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="
                      bg-gray-300
                      px-4
                      py-2
                      rounded
                    "
                >
                  Đóng
                </button>

                <button
                  className="
                      bg-blue-600
                      text-white
                      px-4
                      py-2
                      rounded
                    "
                >
                  {editId ? "Cập nhật" : "Thêm"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Products;
