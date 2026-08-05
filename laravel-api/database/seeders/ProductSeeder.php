<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Product;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $products = [
            [
                'name' => 'Laptop Lenovo',
                'price' => 15000000,
                'description' => 'Laptop học lập trình'
            ],
            [
                'name' => 'Laptop Asus',
                'price' => 20000000,
                'description' => 'Laptop gaming'
            ],
            [
                'name' => 'Chuột Logitech',
                'price' => 500000,
                'description' => 'Chuột không dây'
            ],
            [
                'name' => 'Bàn phím cơ',
                'price' => 1200000,
                'description' => 'Bàn phím RGB'
            ],
            [
                'name' => 'Màn hình LG',
                'price' => 4000000,
                'description' => 'Màn hình 24 inch'
            ],
            [
                'name' => 'Tai nghe Sony',
                'price' => 2500000,
                'description' => 'Tai nghe chống ồn'
            ],
            [
                'name' => 'Điện thoại Samsung',
                'price' => 10000000,
                'description' => 'Điện thoại Android'
            ],
            [
                'name' => 'iPhone 16',
                'price' => 25000000,
                'description' => 'Điện thoại Apple'
            ],
            [
                'name' => 'Ổ cứng SSD',
                'price' => 1500000,
                'description' => 'SSD 1TB'
            ],
            [
                'name' => 'RAM 16GB',
                'price' => 900000,
                'description' => 'RAM DDR5'
            ],
        ];

        foreach ($products as $product) {
            Product::create($product);
        }
    }
}
