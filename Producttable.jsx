import React, { useEffect, useState, useMemo } from "react";

export default function ProductTable() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState("default");
  const [category, setCategory] = useState("all");
  const [loading, setLoading] = useState(true);

  // ✅ Fetch data from API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        console.error("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // ✅ Unique categories
  const categories = useMemo(() => {
    const unique = [...new Set(products.map((p) => p.category))];
    return ["all", ...unique];
  }, [products]);

  // ✅ Filter + Search + Sort logic
  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    // Smart search (matches title or category)
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(term) ||
          p.category.toLowerCase().includes(term)
      );
    }

    // Filter by category
    if (category !== "all") {
      filtered = filtered.filter((p) => p.category === category);
    }

    // Sorting
    if (sortOption === "priceLowHigh") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortOption === "priceHighLow") {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortOption === "rating") {
      filtered.sort((a, b) => b.rating.rate - a.rating.rate);
    }

    return filtered;
  }, [products, searchTerm, category, sortOption]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-gray-700 text-xl font-semibold">
        Loading products...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-10">
      <div className="max-w-6xl mx-auto bg-white p-6 rounded-2xl shadow-lg">
        {/* Header */}
        <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
          🛍 Product Listing Dashboard
        </h1>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 justify-between mb-6">
          <input
            type="text"
            placeholder="🔍 Search by title or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 flex-grow text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:ring-2 focus:ring-blue-400"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>

          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 text-gray-700 focus:ring-2 focus:ring-blue-400"
          >
            <option value="default">Sort By</option>
            <option value="priceLowHigh">Price: Low → High</option>
            <option value="priceHighLow">Price: High → Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
          <table className="min-w-full text-sm text-left text-gray-700 border-collapse">
            <thead className="bg-gray-100 text-gray-900 font-semibold uppercase text-sm border-b">
              <tr>
                <th className="px-4 py-3 border-r">Image</th>
                <th className="px-4 py-3 border-r">Title</th>
                <th className="px-4 py-3 border-r">Category</th>
                <th className="px-4 py-3 border-r">Price</th>
                <th className="px-4 py-3 border-r">Rating</th>
                <th className="px-4 py-3">Stock</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <tr
                    key={product.id}
                    className="border-b hover:bg-blue-50 transition-all"
                  >
                    <td className="px-4 py-3 border-r">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="w-12 h-12 object-contain"
                      />
                    </td>
                    <td className="px-4 py-3 border-r">{product.title}</td>
                    <td className="px-4 py-3 border-r capitalize">
                      {product.category}
                    </td>
                    <td className="px-4 py-3 border-r font-medium text-green-600">
                      ₹{(product.price * 83).toFixed(0)}
                    </td>
                    <td className="px-4 py-3 border-r">
                      ⭐ {product.rating.rate} ({product.rating.count})
                    </td>
                    <td className="px-4 py-3 text-center">
                      {product.rating.count > 100 ? (
                        <span className="bg-green-100 text-green-700 px-2 py-1 rounded-md text-xs font-medium">
                          In Stock
                        </span>
                      ) : (
                        <span className="bg-red-100 text-red-700 px-2 py-1 rounded-md text-xs font-medium">
                          Limited
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="6"
                    className="text-center py-6 text-gray-500 italic"
                  >
                    No matching products found 😕
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
