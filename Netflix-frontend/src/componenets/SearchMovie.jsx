import React from "react";
import { Authcontext } from "../contexts/Authcontext";
import { Link } from "react-router-dom";
import { FaPlay } from "react-icons/fa";

function SearchMovie() {
  const { serachResults } = Authcontext();
  return (
    <div className="bg-black inset-0 fixed w-full h-full mt-15 z-10 p-10">
      {serachResults.length > 0 ? (
        <div className="flex flex-wrap  justify-center gap-2 overflow-y-scroll max-h-110 z-50 w-full py-2 scrollbar-hide ">
          {serachResults.map((movie) => (
            <div className="relative w-[32%] h-50 mb-3  group">
              <img
                src={movie.bannerimage}
                className="w-full h-full  hover:scale-110 transition-transform duration-300 "
              />
              <div className="absolute inset-0 bg-black transition-opacity  opacity-0 group-hover:opacity-50 duration-300"></div>
              <Link
                to={movie?.videolink}
                target="_blank"
                className="bg-white  text-black w-30 m-auto h-10 rounded-[5px] p-1 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100  duration-100 absolute inset-0"
              >
                <FaPlay /> <p className="font-bold">Play</p>
              </Link>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex justify-center items-center  w-full relative top-30 ">
          <h1 className="font-bold text-3xl  pb-1 border-b-red-700 border-b">
            Nothing Found with this Keywords.
          </h1>
        </div>
      )}
    </div>
  );
}

export default SearchMovie;
