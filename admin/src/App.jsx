import React, { useContext } from 'react';
import Login from './Pages/login';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AdminContext } from './context/AdminContext';
import Navbar from './Components/Navbar/Navbar';
import Sidebar from './Components/Sidebar/Sidebar';
import { Route, Routes } from 'react-router-dom';
import Dashboard from './Pages/Dashboard';
import Reservation from './Pages/Reservation';
import MenuList from './Pages/Menulist';
import AddMenuItem from './Pages/AddMenuItem';
import Orders from './Pages/Orders';
import Settings from './Pages/Settings';

const App = () => {
  const { aToken } = useContext(AdminContext);

  return aToken ? (
    <div className='bg-[#F8F9FD]'>
      <ToastContainer />
      <Navbar />
      <div className='flex items-start'>
        <Sidebar />
        <div className="flex-1 p-4">
          <Routes>
            <Route path='/' element={<Dashboard />} />
            <Route path='/admin-dashboard' element={<Dashboard />} />
            <Route path='/reservation' element={<Reservation />} />
            <Route path='/menulist' element={<MenuList />} />
            <Route path='/orders' element={<Orders />} />
            <Route path='/add-menu-item' element={<AddMenuItem />} /> {/* Fixed here */}
            <Route path='/settings' element={<Settings />} />
          </Routes>
        </div>
      </div>
    </div>
  ) : (
    <>
      <Login />
      <ToastContainer />
    </>
  );
};

export default App;
