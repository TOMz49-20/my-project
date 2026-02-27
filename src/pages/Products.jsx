import { useState } from "react";
import ProductCard from "../components/ProductCard";

const Products = () => {

  const [search, setSearch] = useState("");

  const products = [
    { id: 1, name: "คีย์บอร์ด RGB", price: 1200, image: "https://down-th.img.susercontent.com/file/th-11134207-7r98s-lriai3q4jvcedf_tn" },
    { id: 2, name: "เมาส์ไร้สาย", price: 590, image: "https://mediam.dotlife.store/media/catalog/product/cache/3b7e899159f673788675d87d1d929a98/_/s/_steelseries_gaming_mouse_wireless_aerox_5_-_diablo_iv.001.jpeg" },
    { id: 3, name: "หูฟัง LOGITECH", price: 1090, image: "https://ihcupload.s3.ap-southeast-1.amazonaws.com/img/product/products72280_800.jpg" },
    { id: 4, name: "ไมโครโฟน MAONO", price: 3190, image: "https://ihcupload.s3.ap-southeast-1.amazonaws.com/img/product/products155492_800.jpg" },
    { id: 5, name: "โต๊ะเกมมิ่ง NUBWO", price: 2990, image: "https://ihcupload.s3.ap-southeast-1.amazonaws.com/img/product/products155482_800.jpg" },
    { id: 6, name: "เคส THERMALTAKE", price: 5190, image: "https://ihcupload.s3.ap-southeast-1.amazonaws.com/img/product/products155778_800.jpg" },
    { id: 7, name: "คีย์บอร์ด KZZI", price: 2999, image: "https://ihcupload.s3.ap-southeast-1.amazonaws.com/img/product/product32812_800.png" },
    { id: 8, name: "เมนบอร์ด MSI", price: 4990, image: "https://ihcupload.s3.ap-southeast-1.amazonaws.com/img/product/products155576_800.jpg" },
  ];

  // 🔍 Filter แบบ Real-time
  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>รายการสินค้าทั้งหมด</h2>

      {/* 🔎 ช่องค้นหา */}
      <input
        type="text"
        placeholder="ค้นหาสินค้า..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "8px",
          marginBottom: "20px",
          width: "250px"
        }}
      />

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {filteredProducts.length > 0 ? (
          filteredProducts.map(item => (
            <ProductCard key={item.id} {...item} />
          ))
        ) : (
          <p>ไม่พบสินค้า</p>
        )}
      </div>
    </div>
  );
};

export default Products;