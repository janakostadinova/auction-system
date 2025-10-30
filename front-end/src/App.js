import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Register from './components/Register';
import Payment from './components/Payment';
import Login from './components/Login';
import CategoryForm from './components/CategoryForm';
import CategoryList from './components/CategoryList';
import AddProductForm from './components/AddProductForm';
import MainContainer from './components/MainContainer';
import History from './components/History';
import Home from './components/Home';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { isTokenExpired } from './utils/tokenHelper';

function App() {

  useEffect(() => {
    const token = localStorage.getItem('jwtToken');
    if (isTokenExpired(token)) {
      localStorage.removeItem('jwtToken');
    }
  }, []);

  return (
    <Router>
      <Routes>
        <Route
          path="*"
          element={
            <>
              <ToastContainer />
              <ConditionalNavbar />
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/register" element={<Register />} />
                <Route path="/login" element={<Login />} />
                <Route path="/payment" element={<Payment />} />
                <Route path="/add/category" element={<CategoryForm />} />
                <Route path="/edit/category/:id" element={<CategoryForm />} />
                <Route path="/category" element={<CategoryList />} />
                <Route path="/add/product" element={<AddProductForm />} />
                <Route path="/product" element={<MainContainer />} />
                <Route path="/history" element={<History />} />
              </Routes>
            </>
          }
        />
      </Routes>
    </Router>
  );
}

function ConditionalNavbar() {
  const location = useLocation();

  if (location.pathname === '/register' || location.pathname === '/login' || location.pathname === '/payment') {
    return null;
  }

  return <Navbar />;
}

export default App;
