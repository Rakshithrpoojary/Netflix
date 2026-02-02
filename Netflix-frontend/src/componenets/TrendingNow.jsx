import React, { useRef, useState } from "react";
import {
  MdOutlineKeyboardArrowLeft,
  MdOutlineKeyboardArrowRight,
} from "react-icons/md";
import ViewDetails from "./ViewDetails";
import { Authcontext } from "../contexts/Authcontext";
import { Link } from "react-router-dom";
import { IoIosInformationCircleOutline } from "react-icons/io";
import { FaPlay } from "react-icons/fa";

function TrendingNow({ movie, title }) {
  const [slide, setSlide] = useState(0);
  const { showDetails, setShowDetails } = Authcontext();
  const ref = useRef();

  const visibleCount = 5;
  const step = 2;
  const slidenext = () => {
    const maxSlide = movie.length - visibleCount;
    if (slide >= maxSlide) return;
    setSlide(slide + step);
  };

  const slidprev = () => {
    if (slide <= 0) return;
    setSlide(slide - step);
  };

  return (
    <div className="text-white flex flex-col gap-3 bottom-15 relative mb-5 ">
      <h1 className="font-bold text-2xl -mb-2">{title}</h1>
      <div className="flex items-center  relative overflow-hidden">
        <p
          className="absolute right-0 text-4xl z-30 text-red-600 cursor-pointer"
          onClick={slidenext}
        >
          <MdOutlineKeyboardArrowRight />
        </p>

        <div ref={ref} className="flex gap-3 w-full pt-3 h-80   relative">
          {movie?.map(
            (movies, index) =>
              index !== 0 && (
                <div
                  key={movies._id}
                  className="w-[20%] shrink-0 duration-300 group relative"
                  style={{ transform: `translateX(-${slide * 100}%)` }}
                >
                  <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-50"></div>

                  <div className="flex gap-4 opacity-0 group-hover:opacity-100  absolute h-10 transition-opacity duration-300 p-2 bottom-0 w-full">
                    <Link
                      to={movies?.videolink}
                      target="_blank"
                      className="bg-white text-black w-30 rounded-[5px] p-1 flex items-center justify-center gap-2"
                    >
                      <FaPlay /> <p className="font-bold">Play</p>
                    </Link>
                    <button
                      onClick={() =>
                        setShowDetails({ show: true, movie: movies })
                      }
                      className="bg-gray-600 text-white w-30 rounded-[5px] p-1 flex items-center justify-center gap-2"
                    >
                      <IoIosInformationCircleOutline />
                      <p className="font-bold cursor-pointer">Info</p>
                    </button>
                  </div>
                  <img
                    src={movies.cardimage}
                    className="w-full h-full object-cover cursor-pointer"
                  />
                </div>
              )
          )}
        </div>

        <p
          className="cursor-pointer absolute text-4xl text-red-600 left-0 z-30"
          onClick={slidprev}
        >
          <MdOutlineKeyboardArrowLeft />
        </p>
      </div>
      {showDetails.show && (
        <ViewDetails
          showDetails={showDetails.movie}
          setShowDetails={setShowDetails}
        />
      )}
    </div>
  );
}

export default TrendingNow;
