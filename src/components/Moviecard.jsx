import React from "react";

function MovieCard({ allMovieData, loading }) {
  if (loading) {
    return <h2 className="text-white text-center">Loading...</h2>;
  }

  return (
    <div className="flex flex-wrap gap-4 px-4">
      {allMovieData.map((item, index) => {
        return (
          <div
            key={index}
            className="w-full sm:w-[48%] lg:w-[23%]"
          >
            <div className="bg-[#002e4b] p-3 rounded-2xl shadow-lg">
              <img
                className="w-full rounded-lg mb-2"
                src={item.Poster}
                alt={item.Title}
              />

              <h2 className="text-white text-xl font-bold">
                {item.Title}
              </h2>

              <p className="text-gray-300 text-sm mb-3">
                {item.Year}
              </p>

              <button className="w-full bg-yellow-500 text-black font-semibold py-2 rounded-lg hover:bg-yellow-400 transition">
                View Details
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default MovieCard;