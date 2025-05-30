import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { AdminContext } from '../context/AdminContext';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { assets } from '../assets/asset';
import Loader from '../Components/Loader/Loader'


import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts';

// Loading Spinner
const LoadingSpinner = () => (
  <Loader />
);

// Main Dashboard Component
const Dashboard = () => {
  const { backendUrl, aToken } = useContext(AdminContext);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await axios.get(`${backendUrl}/api/admin/stats`, {
          headers: { Authorization: `Bearer ${aToken}` },
        });
        setStats(data);
      } catch (error) {
        toast.error('Failed to fetch dashboard stats');
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [backendUrl, aToken]);

  if (loading) {
    return <LoadingSpinner />;
  }

 const chartData = [
  { name: 'Users', value: stats?.users || 0 },
  { name: 'Orders', value: stats?.orders || 0 },
  { name: 'Bookings', value: stats?.bookings || 0 },
  { name: 'Foods', value: stats?.foods || 0 },
  { name: 'Order Revenue', value: stats?.orderRevenue || 0 },
  { name: 'Booking Revenue', value: stats?.bookingRevenue || 0 },
  { name: 'Total Revenue', value: stats?.revenue || 0 },
];

const COLORS = ['#00bfff', '#ffa500', '#00c49f', '#ff69b4', '#eb282b', '#8e44ad', '#27ae60'];

  return (
    <div className="dashboard-container px-4 sm:px-8 lg:px-16 py-6 bg-white min-h-screen">
      {/* Heading */}
      <h2 className="text-3xl font-bold mb-8 text-gray-800">Admin Dashboard</h2>

      {/* Top Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <Card title="Total Users" value={stats?.users} icon={assets.DashBoard_User} />
        <Card title="Total Orders" value={stats?.orders} icon={assets.Orders} />
        <Card title="Total bookings" value={stats?.bookings} icon={assets.Reservation} />
        <Card title="Total Foods" value={stats?.foods} icon={assets.Reservation} />
        <Card title="Order Revenue" value={stats?.orderRevenue} icon={assets.Reservation} />
        <Card title="booking Revenue" value={stats?.bookingRevenue} icon={assets.Reservation} />
        <Card title="Total Revenue" value={`₹${stats?.revenue}`} icon={assets.Income} />
      </div>

      {/* Overview Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Line Chart (instead of Bar Chart) */}
        <div className="bg-gray-50 rounded-2xl shadow p-6">
          <h3 className="text-xl font-semibold mb-4 text-gray-700">Overview Line Chart</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="value" stroke="#00bfff" strokeWidth={3} activeDot={{ r: 8 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="bg-gray-50 rounded-2xl shadow p-6">
          <h3 className="text-xl font-semibold mb-4 text-gray-700">Overview Pie Chart</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
                label
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

// Card Component
const Card = ({ title, value, icon }) => (
  <div className="flex justify-between items-center p-6 bg-gray-50 rounded-2xl shadow hover:shadow-md transition-all">
    <div>
      <p className="text-sm text-gray-500 mb-1">{title}</p>
      <h3 className="text-2xl font-bold text-black">{value}</h3>
    </div>
    <img src={icon} alt="icon" className="w-10 h-10 object-contain" />
  </div>
);

export default Dashboard;
