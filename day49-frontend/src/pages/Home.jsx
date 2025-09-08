import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { baseUrl } from "../api";
import Navbar from "../components/Navbar";

function Home() {

  const [products, setProducts] = useState([]);
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  }

  const fetchProducts = async () => {
    try {
      const res = await axios.get(`${baseUrl}/products`);
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    fetchProducts();
  }, []);
  console.log(products);


  return (
    <div>
      <Navbar />
      <div className="p-4">
        <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
          {
            products.map(data => (
              <div className="bg-gray-200 p-4 rounded">
                <h1>{data.title}</h1>
                <p>{data.description}</p>
                <h4>{data.price}</h4>
                <button>Buy now</button>
              </div>
            ))
          }
        </div>
      </div>

    </div>
  );
}

export default Home;
