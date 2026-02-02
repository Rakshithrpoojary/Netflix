import React from "react";
import { Authcontext } from "../contexts/Authcontext";
import { IoIosInformationCircleOutline } from "react-icons/io";
import { FaPlay } from "react-icons/fa";
import { Link } from "react-router-dom";

function BannerDescription({ bannerData }) {
  const { setShowDetails } = Authcontext();

  return (
    <div className="text-white  flex flex-col items-start absolute p-3 justify-center  w-[40%] md:top-80 left-3 gap-3 font-bold">
      <p>{bannerData?.description}</p>
      <div className="flex gap-4">
        <Link
          to={bannerData?.videolink}
          target="_blank"
          className="bg-white text-black w-30 rounded-[5px] p-1 flex items-center justify-center gap-2"
        >
          <FaPlay /> <p className="font-bold">Play</p>
        </Link>
        <button
          onClick={() => setShowDetails({ show: true, movie: bannerData })}
          className="bg-gray-600 text-white w-30 rounded-[5px] p-1 flex items-center justify-center gap-2"
        >
          <IoIosInformationCircleOutline />
          <p className="font-bold cursor-pointer">More info</p>
        </button>
      </div>
    </div>
  );
}

export default BannerDescription;
