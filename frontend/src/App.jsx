import React from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import { ToastContainer } from 'react-toastify'; 
import 'react-toastify/dist/ReactToastify.css';

// Pages
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import Menu from './pages/Menu';
import Booking from './pages/Booking';
import LoginSignup from './components/LoginSignup/LoginSignup'; // ✅ Corrected import
import Cart from './pages/Cart';
import Offers from './pages/Offers';
import Profile from './pages/Profile';
import Service from './pages/Service';

const App = () => {
  const location = useLocation();

  // Hide Navbar and Footer on these routes
  const hideLayoutRoutes = ['/login', '/cart'];
  const shouldHideLayout = hideLayoutRoutes.includes(location.pathname);

  return (
    <div>
      {!shouldHideLayout && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/menu/:category" element={<Menu />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/login" element={<LoginSignup />} /> {/* ✅ Corrected */}
        <Route path="/cart" element={<Cart />} />
        <Route path="/offers" element={<Offers />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/service" element={<Service />} />
        <Route path="/service/:specially" element={<Service />} />
      </Routes>

      {!shouldHideLayout && <Footer />}
      <ToastContainer autoClose={3000} /> {/* ✅ Proper ToastContainer */}
    </div>
  );
};

export default App;
