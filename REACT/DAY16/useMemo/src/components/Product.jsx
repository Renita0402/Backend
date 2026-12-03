
import { useState, useEffect, useMemo } from "react";

const Product = () => {

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("");
  const [theme, setTheme] = useState("light");
  const [loading, setLoading] = useState(true);

  // Fetch API Data
  useEffect(() => {

    const getProducts = async () => {
      try {
        const response = await fetch(
          "https://dummyjson.com/products"
        );

        const data = await response.json();

        setProducts(data.products);

      } catch (error) {
        console.log("Error fetching products", error);
      } finally {
        setLoading(false);
      }
    };

    getProducts();

  }, []);

  // Unique Categories
  const categories = useMemo(() => {
    return [...new Set(products.map((p) => p.category))];
  }, [products]);

  // Search + Category Filter + Sorting
  const filteredProducts = useMemo(() => {

    let result = products.filter((p) => {

      const searchMatch = p.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const categoryMatch =
        category === "All" || p.category === category;

      return searchMatch && categoryMatch;

    });

    if (sort === "low") {
      result = [...result].sort(
        (a, b) => a.price - b.price
      );
    }

    if (sort === "high") {
      result = [...result].sort(
        (a, b) => b.price - a.price
      );
    }

    return result;

  }, [products, search, category, sort]);

  // Total Product Count
  const totalCount = products.length;

  const dark = theme === "dark";

  return (

    <div style={{
      backgroundColor: dark ? "#222" : "#fff",
      color: dark ? "#fff" : "#222",
      minHeight: "100vh",
      padding: "20px"
    }}>

      <h1>Product Management</h1>

      {/* Theme Toggle */}
      <button onClick={() =>
        setTheme(dark ? "light" : "dark")
      }>
        {dark ? "Light Mode" : "Dark Mode"}
      </button>

      <hr />

      {/* Product Count */}
      <h2>Total Products: {totalCount}</h2>

      <h2>Showing: {filteredProducts.length}</h2>

      <hr />

      {/* Search */}
      <input
        type="text"
        placeholder="Search product..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <br /><br />

      {/* Category Filter */}
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >

        <option value="All">All Categories</option>

        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}

      </select>

      <br /><br />

      {/* Price Sorting */}
      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
      >

        <option value="">Default Price</option>
        <option value="low">Low to High</option>
        <option value="high">High to Low</option>

      </select>

      <hr />

      {/* Product List */}
      <h2>Product List</h2>

      {loading ? (

        <h3>Loading Products...</h3>

      ) : filteredProducts.length > 0 ? (

        filteredProducts.map((p) => (

          <div key={p.id}>

            <h3>{p.title}</h3>

            <img
              src={p.thumbnail}
              alt={p.title}
              width="120"
            />

            <p>Category: {p.category}</p>

            <p>Price: ${p.price}</p>

            <hr />

          </div>

        ))

      ) : (

        <h3>No Products Found</h3>

      )}

    </div>

  );

};

export default Product;
