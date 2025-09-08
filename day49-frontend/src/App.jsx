import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";

import ProtectedRoutes from './components/ProtectedRoutes';

function App() {
  return (
    <>
    <Routes>
      <Route path='/' element={<Login />} />
      <Route path='/register' element={<Signup />} />
      <Route path='/home' element={
        <ProtectedRoutes>
          <Home />
        </ProtectedRoutes>
      } />
      <Route path='/dashboard' element={
        <ProtectedRoutes>
          <Dashboard />
        </ProtectedRoutes>
      } />
    </Routes>
    </>
  )
}

export default App;