import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer
      style={{ fontFamily: "'Lexend', sans-serif" }}
      className="bg-[#e3f8ff] text-gray-700 py-10 px-6 md:px-16"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Logo & Social Links */}
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Dine Ease</h1>
          <p className="text-base md:text-lg mt-2">©2023 All Rights Reserved</p>
          <p className="text-base md:text-lg">By: AAA</p>
          <h2 className="mt-4 text-lg md:text-xl font-bold text-orange-500">Follow Us On:</h2>
          <div className="flex space-x-4 mt-2">
            <a href="#" className="text-gray-600 hover:text-orange-500"><FaFacebook size={24} /></a>
            <a href="#" className="text-gray-600 hover:text-orange-500"><FaTwitter size={24} /></a>
            <a href="#" className="text-gray-600 hover:text-orange-500"><FaInstagram size={24} /></a>
          </div>
        </div>

        {/* Menu Links */}
        <div>
          <h2 className="text-lg md:text-xl font-bold text-orange-500">Menu</h2>
          <ul className="mt-2 space-y-2">
            <li><a href="#" className="text-base md:text-lg hover:text-orange-500">Home</a></li>
            <li><a href="#" className="text-base md:text-lg hover:text-orange-500">Offers</a></li>
            <li><a href="#" className="text-base md:text-lg hover:text-orange-500">Service</a></li>
            <li><a href="#" className="text-base md:text-lg hover:text-orange-500">About Us</a></li>
          </ul>
        </div>

        {/* Information Links */}
        <div>
          <h2 className="text-lg md:text-xl font-bold text-orange-500">Information</h2>
          <ul className="mt-2 space-y-2">
            <li><a href="#" className="text-base md:text-lg hover:text-orange-500">Quality</a></li>
            <li><a href="#" className="text-base md:text-lg hover:text-orange-500">Make A Choice</a></li>
            <li><a href="#" className="text-base md:text-lg hover:text-orange-500">Fast Delivery</a></li>
          </ul>
        </div>

        {/* Contact Information */}
        <div>
          <h2 className="text-lg md:text-xl font-bold text-orange-500">Contact</h2>
          <p className="mt-2 text-base md:text-lg">+1234560789</p>
          <p className="mt-1 text-base md:text-lg">Explore</p>
          <p className="mt-1 text-base md:text-lg">Info@dineease.com</p>
          <p className="mt-1 text-base md:text-lg">12, Maharashtra, India</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
