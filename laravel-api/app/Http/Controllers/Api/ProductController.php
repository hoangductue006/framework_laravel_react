<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;
use App\Http\Requests\StoreProductRequest;
use App\Http\Requests\UpdateProductRequest;
use App\Http\Resources\ProductResource;

class ProductController extends Controller
{
    // Lấy danh sách sản phẩm
    public function index(Request $request)
    {
        // dd('day la trang danh sach san pham');

        $products = Product::query();

        // Tìm kiếm theo tên
        if ($request->keyword) {
            $products->where('name', 'like', '%' . $request->keyword . '%');
        }

        // Phân trang
        $products = $products->paginate(10);

        return ProductResource::collection($products);
    }


    // Thêm sản phẩm
    public function store(StoreProductRequest $request)
    {
        // dd('day la trang them san pham');
        $data = $request->validated();


        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')
                ->store('products', 'public');
        }


        $product = Product::create($data);

        return response()->json([
            'message' => 'Thêm sản phẩm thành công',
            'data' => new ProductResource($product)
        ], 201);
    }


    // Xem chi tiết sản phẩm
    public function show(Product $product)
    {
        // dd('day la trang chi tiet san pham');
        return new ProductResource($product);
    }


    // Cập nhật sản phẩm
    public function update(UpdateProductRequest $request, Product $product)
    {
        // dd($request);
        $product->update($request->validated());

        return response()->json([
            'message' => 'Cập nhật thành công',
            'data' => new ProductResource($product)
        ]);
    }


    // Xóa sản phẩm
    public function destroy(Product $product)
    {
        $product->delete();

        return response()->json([
            'message' => 'Xóa thành công'
        ]);
    }
}
