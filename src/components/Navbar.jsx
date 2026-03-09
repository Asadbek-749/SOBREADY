import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/svg/logo.svg";
import Sreach from "../assets/svg/sreach.svg";
import UserIcon from "../assets/svg/user.svg";
import CellIcon from "../assets/svg/cell.svg";

const Navbar = () => {
  return (
    <nav className="border-b-2 border-gray-200">
      <div className="container mx-auto py-6 flex items-center justify-between">
        {/* Logo */}
        <div>
          <Link to="/">
            <img src={logo} alt="Logo" className="h-8" />
          </Link>
        </div>

        {/* Nav link */}
        <div className="flex gap-6 font-medium">
          <Link
            title="Home"
            to="/"
            className="text-[#888888] hover:text-red-700"
          >
            Home
          </Link>
          <Link
            title="Category"
            to="/about"
            className="text-[#888888] hover:text-red-700"
          >
            Category
          </Link>
          <Link
            title="Shop"
            to="/shop"
            className="text-[#888888] hover:text-red-700"
          >
            Shop
          </Link>
          <Link
            title="Blog"
            to="/blog"
            className="text-[#888888] hover:text-red-700"
          >
            Blog
          </Link>
          <Link
            title="Page"
            to="/page"
            className="text-[#888888] hover:text-red-700"
          >
            Page
          </Link>
        </div>

        {/* User Cell  */}
        <div className="flex items-center gap-5">
          <div className="bg-[#E21A431A] flex items-center h-[50px] ">
            <input
              type="text"
              placeholder="Search..."
              className="py-4 px-4 outline-none focus:ring-0 p-0"
            />
            <span className="bg-red-600 w-[50px] h-[50px] ">
              <img src={Sreach} alt="icon" className=" h-full py-4 px-4" />
            </span>
          </div>

          <div className="bg-[#E21A431A] w-[50px] h-[50px] ">
            <img src={UserIcon} alt="icon" className=" h-full py-4 px-4" />
          </div>

          <div className="bg-[#E21A431A] w-[50px] h-[50px] ">
            <img src={CellIcon} alt="icon" className=" h-full py-4 px-4" />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
