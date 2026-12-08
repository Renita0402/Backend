
import { useState, useEffect, useMemo } from 'react';

const Product = () => {

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(true);

    const fetchProducts = async () => {
      try {

        const response = await fetch('https://dummyjson.com/products');
        const data = await response.json();

        setProducts(data.products);

      } catch (error) {
        console.log(error);
      }
    };
     useEffect(() => {
    fetchProducts();
  }, []);

  const filteredProducts = useMemo(() => {

    return products.filter((item) => {

      const matchSearch = item.title .toLowerCase().includes(search.toLowerCase());

      const matchCategory =category === 'All' || item.category === category;

      return matchSearch && matchCategory;

    });

  }, 
  [products, search, category]);

  return (

    <div>
      <div>

        <h1>Product</h1>

        <input type="text" placeholder="Search products..."value={search}onChange={(e) => setSearch(e.target.value)}/>

        <select value={category}onChange={(e) => setCategory(e.target.value)} >
          <option value="All">All Categories</option>

          {[...new Set(products.map(item => item.category))].map( (item) => ( <option key={item} value={item}>{item} </option> )
          )}

        </select>

        {loading ? (<p> Loading Products... </p>) : (
             <>

            <div>

              {filteredProducts.map((item) => (
                <div key={i.id} >

                  <img src={i.thumbnail}alt={i.title}/>
                  <h2>{i.title} </h2>
                  <p>{i.category} </p>
                  <p>{i.price} </p>
                </div>
              ))}
            </div>

            {filteredProducts.length === 0 && ( <p>No Products Found! </p> )}
          </>
        )}
      </div>
    </div>
  );
};
export default Product;
