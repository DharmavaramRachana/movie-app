import React from "react";

function Searchbar({searchMovie, setsearchMovie, fetchMovieData}) {
  return (
    <div className="flex justify-center mt-8 mb-8">
      <input
        type="text"
        placeholder="Search movies..."
        value={searchMovie}
        onChange={(e) => setsearchMovie(e.target.value)}
        className="w-96 px-4 py-2 border border-gray-300 rounded-l-lg bg-gray-200 placeholder-gray-500 focus:outline-none"
      />

      <button onClick={fetchMovieData} className="px-6 py-2 bg-yellow-500 text-white font-semibold rounded-r-lg hover:bg-yellow-600 transition duration-300">
        Search
      </button>
    </div>
  );
}

export default Searchbar;