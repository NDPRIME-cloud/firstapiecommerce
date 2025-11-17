import { useState, useEffect } from "react";
import { Link } from "react-router-dom"
import axios from "axios";

const Welcome = () => {
  const [products, setProducts] = useState([]);
  console.log(products);
  const [error, setError] = useState("");

  const getAllProducts = async () => {
    try {
      const res = await axios.get(`https://dummyjson.com/products`);
      console.log(res);

      if (res?.data) {
        setProducts(res?.data?.products);
      }

      if (res.status !== 200) {
        throw new Error("Check internet connection. ");
      }
    } catch (error) {
      if (error) {
        setError("lodad failed. Try again.");
      }
    }
  };

  useEffect(() => {
    getAllProducts();
  }, []);

  return (
    <div>
  {/* {  products.length ? ( <p>Welcome</p>) : (<p>WELCOME </p>)} */}
  <p>Welcome</p>
      {error && <p>{error}</p>}

      <div className="container">
        {products?.map((item, idx) => (
          <Link to={`/products/${item.id}`} className="product-container" key={idx}>
            <img src={item.thumbnail} alt="" />
            <h1>{item?.title}</h1>
           
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Welcome;
