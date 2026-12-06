
import { useState, useMemo } from 'react';

const ProductManagement = () => {

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('default');
  const [dark, setDark] = useState(false);

  const products = [
    { id: 1, name: 'Laptop', category: 'Electronics', price: 50000 },
    { id: 2, name: 'Mobile', category: 'Electronics', price: 20000 },
    { id: 3, name: 'Headphones', category: 'Electronics', price: 3000 },
    { id: 4, name: 'Keyboard', category: 'Electronics', price: 1500 },
    { id: 5, name: 'T-Shirt', category: 'Fashion', price: 800 },
    { id: 6, name: 'Jeans', category: 'Fashion', price: 1500 },
    { id: 7, name: 'Shoes', category: 'Fashion', price: 2500 },
    { id: 8, name: 'Watch', category: 'Accessories', price: 4000 },
    { id: 9, name: 'Bag', category: 'Accessories', price: 2000 },
    { id: 10, name: 'Sunglasses', category: 'Accessories', price: 1200 }
  ];

  // Search, Filter and Sort
  const filteredProducts = useMemo(() => {

    console.log('Products Calculated');

    let result = [...products];

    // Search
    if (search) {
      result = result.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Category Filter
    if (category !== 'All') {
      result = result.filter((item) =>
        item.category === category
      );
    }

    // Sort
    if (sort === 'low') {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === 'high') {
      result.sort((a, b) => b.price - a.price);
    }

    return result;

  }, [search, category, sort]);

  // Total Price
  const totalPrice = useMemo(() => {

    console.log('Total Price Calculated');

    return filteredProducts.reduce(
      (total, item) => total + item.price, 0
    );

  }, [filteredProducts]);

  return (

    <div className={dark
      ? 'min-h-screen bg-gray-900 text-white p-6'
      : 'min-h-screen bg-gray-100 text-gray-900 p-6'
    }>

      <div className="max-w-4xl mx-auto">

        {/* Heading */}
        <div className="flex justify-between items-center mb-6">

          <h1 className="text-2xl font-bold">
            Product Management
          </h1>

          <button
            onClick={() => setDark(!dark)}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            {dark ? 'Light Mode' : 'Dark Mode'}
          </button>

        </div>

        {/* Search */}
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-3 mb-4 rounded border text-black"
        />

        {/* Category Filter */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="p-3 mr-3 mb-4 rounded text-black"
        >
          <option value="All">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Fashion">Fashion</option>
          <option value="Accessories">Accessories</option>
        </select>

        {/* Sort */}
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="p-3 mb-4 rounded text-black"
        >
          <option value="default">Default</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>

        {/* Summary */}
        <div className="bg-blue-600 text-white p-4 rounded mb-5">

          <h2 className="font-bold">
            Total Products: {filteredProducts.length}
          </h2>

          <h2 className="font-bold">
            Total Price: ₹{totalPrice.toLocaleString('en-IN')}
          </h2>

        </div>

        {/* Product List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {filteredProducts.map((item) => (

            <div
              key={item.id}
              className={dark
                ? 'bg-gray-800 p-5 rounded shadow'
                : 'bg-white p-5 rounded shadow'
              }
            >

              <h2 className="text-xl font-bold">
                {item.name}
              </h2>

              <p className="text-gray-400">
                {item.category}
              </p>

              <p className="font-semibold mt-2">
                ₹{item.price.toLocaleString('en-IN')}
              </p>

            </div>

          ))}

        </div>

        {filteredProducts.length === 0 && (
          <p className="text-center mt-6">
            No Products Found!
          </p>
        )}

      </div>

    </div>
  );
};

export default ProductManagement;
