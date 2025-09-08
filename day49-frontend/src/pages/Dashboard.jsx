import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import axios from 'axios';
import { baseUrl } from '../api';

function Dashboard() {
  const [form, setForm] = useState({
    title: "",
    price: "",
    desription: "",
    makingCompany: "",
    colors: ""
  });
  const[products, setProducts] = useState([]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  const navigate = useNavigate();
  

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

  const handleAddproduct = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const res = await axios.post(`${baseUrl}/products`, form, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      alert(res.data.message);
      setForm({
        title: "",
        price: "",
        description: "",
        makingCompany: "",
        colors: ""
      });
      fetchProducts();
    }catch(err){
      console.error(err);      
    }
  }

  return (
    <div>
      <Navbar />
      <div className='flex justify-center items-center mt-10'>
        <div className='w-full max-w-lg bg-gray-100 rounded-lg shadow-lg p-8'>
          <h3 className='text-2xl font-bold text-gray-700 mb-6 text-center'>Add New Product</h3>

          <form onSubmit={handleAddproduct} className='space-y-5'>
            <div>
              <label htmlFor="" className='block text-gray-600 font-medium mb-1'>Product Title</label>
              <input name='title' onChange={handleChange} value={form.title} type="text" className='w-full border rounded-md px-4 py-2 focus:ring-2 focus:ring-green-500 outline-none' />
            </div>

            <div>
              <label htmlFor="" className='block text-gray-600 font-medium mb-1'>Product Price</label>
              <input name='price' onChange={handleChange} value={form.price} type="number" className='w-full border rounded-md px-4 py-2 focus:ring-2 focus:ring-green-500 outline-none' />
            </div>

            <div>
              <label htmlFor="" className='block text-gray-600 font-medium mb-1'>Description</label>
              <textarea name="description" onChange={handleChange} value={form.description} className='w-full border rounded-md px-4 py-2 focus:ring-2 focus:ring-green-500 outline-none'></textarea>
            </div>

            <div>
              <label htmlFor="" className='block text-gray-600 font-medium mb-1'>Making Company</label>
              <input type="text" name='makingCompany' onChange={handleChange} value={form.makingCompany} className='w-full border rounded-md px-4 py-2 focus:ring-2 focus:ring-green-500 outline-none' />
            </div>

            <div>
              <label htmlFor="" className='block text-gray-600 font-medium mb-1'>Color</label>
              <select name="colors" onChange={handleChange} value={form.colors} className='w-full border rounded-md px-4 py-2 focus:ring-2 focus:ring-green-500 outline-none'>
                <option value="">Select a Color</option>
                <option value="White">White</option>
                <option value="Metalic Grey">Metalic Grey</option>
                <option value="Metalic Black">Metalic Black</option>
              </select>
            </div>

            <button type='submit' className='w-full bg-green-500 px-5 py-2 rounded-md text-white font-semibold shadow-md'>Add Product</button>
          </form>
        </div>
      </div>

      <div className="p-4 mt-5">
        <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
          {
            products.map(data => (
              <div key={data._id} className="bg-gray-200 p-4 rounded">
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

  )
}

export default Dashboard