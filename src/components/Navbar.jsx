import React from "react";

function Navbar() {
  return (
    <nav className="sticky top-0 z-20 flex flex-wrap items-center justify-between bg-[#40407a] px-6 py-4 shadow-lg">
      {/* Left Section */}
    <div className="flex items-center space-x-2">
    <span className="text-4xl">🎬</span>
    <h1 className="text-3xl font-extrabold bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
        CineVerse
    </h1>
    </div>
        
      {/* Right Section */}
      <ul className="flex space-x-6 text-white font-medium">
        <li className="cursor-pointer hover:text-yellow-400 transition duration-300">
          Home
        </li>
        <li className="cursor-pointer hover:text-yellow-400 transition duration-300">
          Movies
        </li>
        <li className="cursor-pointer hover:text-yellow-400 transition duration-300">
          Trending
        </li>
        <li className="cursor-pointer hover:text-yellow-400 transition duration-300">
          Favorites
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;