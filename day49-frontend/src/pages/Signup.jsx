import axios from 'axios';
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { baseUrl } from '../api';

function Signup() {
  const[form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    role: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({...form, [e.target.name]: e.target.value});
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post(`${baseUrl}/auth/register`, form);
    navigate("/");
  }

  return (
    <div className='p-8 mt-14 bg-gray-200 rounded-lg max-w-sm mx-auto'>
        <h2 className='text-xl text-center font-bold mb-4'>Signup form</h2>

        <form onSubmit={handleSubmit} className='space-y-4'>
          <input placeholder='John' name='username' type="text" onChange={handleChange} className='border rounded-md font-semibold px-3 w-full' />
          <input placeholder='john@mail.com' name='email' type="email" onChange={handleChange} className='border rounded-md font-semibold px-3 w-full' />
          <input placeholder='*****' name='password' type="password" onChange={handleChange} className='border rounded-md font-semibold px-3 w-full' />
          <select name="role" onChange={handleChange} className='border rounded-md font-semibold px-3 w-full'>
            <option value="">-- Select your role --</option>
            <option value="buyer">Buyer</option>
            <option value="seller">Seller</option>
          </select> <br />

          <button type='submit' className='bg-blue-500 w-full rounded-lg text-white rounded px-3 py-1 mb-4'>Signup</button>
        </form>
        <p className='text-sm font-semibold'>Already have an account <Link className='text-blue-500 font-bold' to="/">Login</Link></p>
      </div>
  )
}

export default Signup