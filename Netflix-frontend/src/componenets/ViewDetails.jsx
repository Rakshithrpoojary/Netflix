import React from "react";
import { FaPlay } from "react-icons/fa";
import { FiPlusSquare } from "react-icons/fi";
import { SlLike } from "react-icons/sl";
import { Authcontext } from "../contexts/Authcontext";
import { Link } from "react-router-dom";

function ViewDetails({ showDetails, setShowDetails }) {
  const { logedindata } = Authcontext();
  console.log("l", showDetails);
  return (
    <div
      onClick={() => setShowDetails({ show: false, movie: {} })}
      className="black-overlay-viewdetails fixed inset-0 z-50 duration-100"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-[45%] mx-auto rounded-sm  overflow-scroll  max-h-130 scrollbar-hide mt-2"
      >
        <div className="relative w-full  max-h-200">
          <img src={showDetails.bannerimage} className="w-full" />
          <span className="absolute   flex gap-2 bottom-2 left-6 cursor-pointer">
            <Link
              to={showDetails.videolink}
              target="_blank"
              className="flex cursor-pointer rounded-sm justify-center items-center px-8  gap-2 bg-white text-black font-bold py-1"
            >
              <p>
                <FaPlay />
              </p>
              <p>Play</p>
            </Link>
            <p className="text-3xl">
              <FiPlusSquare />
            </p>
            <p className="font-bold text-3xl">
              <SlLike />
            </p>
          </span>
        </div>

        <section className="grid z-9999 grid-cols-[70%_30%]  shadow-[0_-20px_30px_50px_rgba(0, 128, 0, 1)] bg-[#181818] gap-4 w-full">
          <div className=" h-auto flex gap-4 flex-col items-start p-2 pl-5 justify-center">
            <p className="text-sm flex items-center gap-1">
              <p>Duration:</p>
              <p className="inline text-green-700 font-bold align-text-bottom leading-2.5">
                2025 1h 43m
              </p>
            </p>
            <p className="text-[0.7rem] text-justify leading-5.5">
              {showDetails.description}
            </p>
          </div>
          <div className="p-2">
            <span className="flex justify-start text-sm items-start gap-2 mb-4">
              <p className="text-sm flex items-center flex-wrap gap-1">
                <p className=" font-bold text-gray-500 text-[0.7rem]">Cast:</p>
                <p className="text-[0.7rem] text-left leading-5.5">
                  {showDetails.cast}
                </p>
              </p>
            </span>
            <span className="flex justify-start text-sm items-start gap-2 mb-4">
              <p className="text-sm flex items-center gap-1">
                <p className=" font-bold text-gray-500 text-[0.7rem]">
                  Geners:
                </p>
                <p className="text-[0.7rem] text-left leading-5.5">
                  {showDetails.gener}
                </p>
              </p>
            </span>
            <span className="flex justify-start text-sm items-start gap-2 mb-4">
              <p className="text-sm flex items-center gap-1">
                <p className=" font-bold text-gray-500 text-[0.7rem]">
                  This Movie is:
                </p>
                <p className="text-[0.7rem] text-left leading-5.5">
                  {showDetails.gener}
                </p>
              </p>
            </span>
          </div>
        </section>
        <div className=" w-full flex flex-col px-4 bg-[#181818]">
          <p className="font-bold mb-3">More Like This</p>
          <div className="flex flex-wrap  gap-2 w-full ">
            {logedindata.movie.map(
              (movie) =>
                movie.gener === showDetails.gener && (
                  <div key={movie._id} className="w-[32%]  cursor-pointer ">
                    <img className="w-full h-30" src={movie.bannerimage} />
                    <div className="bg-[#333333] p-2">
                      <span className="flex justify-between ">
                        <p className="text-[0.5rem]">2020</p>
                        <p>
                          <FiPlusSquare />
                        </p>
                      </span>
                      <p className="text-[0.5rem] mt-2 text-gray-300 font-semibold">
                        {movie.description}
                      </p>
                    </div>
                  </div>
                )
            )}
          </div>
        </div>
        <div className="bg-[#181818]  px-5 pt-5 pb-5">
          <p className="font-bold mb-5">{showDetails.moviename}</p>
          <span className="flex gap-4">
            <p className="text-gray-500 text-[0.8rem]">Creators</p>
            <p className="text-[0.8rem] text-gray-300 font-semibold">
              {showDetails.director}
            </p>
          </span>
          <span className="flex gap-10">
            <p className="text-gray-500 text-[0.8rem]">Cast</p>
            <p className="text-[0.8rem] text-gray-300 font-semibold">
              {showDetails.cast}
            </p>
          </span>
          <span className="flex gap-8">
            <p className="text-gray-500 text-[0.8rem]">Gener</p>
            <p className="text-[0.8rem] text-gray-300 font-semibold">
              {showDetails.gener}
            </p>
          </span>
        </div>
      </div>
    </div>
  );
}

export default ViewDetails;
