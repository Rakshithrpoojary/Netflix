import React, { useEffect, useRef, useState } from "react";
import { FaCloudUploadAlt } from "react-icons/fa";
import { Authcontext } from "../contexts/Authcontext";

function Addmovie({ setUtility }) {
  const formref = useRef();
  const { addMovie } = Authcontext();

  const [movies, setmovies] = useState({
    moviename: "",
    description: "",
    gener: "",
    category: "",
    director: "",
    cast: "",
    bannerimage: "",
    cardimage: "",
    videolink: "",
  });
  const onChangeHandler = (e) => {
    const { name, value, files } = e.target;
    setmovies((prev) => ({ ...prev, [name]: files ? files[0] : value }));
  };

  return (
    <div
      onClick={() => setUtility((prev) => ({ ...prev, addmovie: false }))}
      className="black-overlay fixed inset-0 z-50 duration-300"
    >
      <form
        onClick={(e) => e.stopPropagation()}
        ref={formref}
        onSubmit={(e) => addMovie(e, movies)}
        encType="multipart/form-data"
        className="border-2 w-[30%] bg-black justify-self-center text-white border-b-gray-500 flex flex-col gap-2 relative mt-2 h-131 overflow-scroll p-4 scrollbar-hide rounded-xl"
      >
        <h1 className="text-center">Add movie</h1>
        <input
          className="border-2 rounded-2xl border-white p-2"
          placeholder="Movie Name"
          name="moviename"
          onChange={onChangeHandler}
        />
        <input
          className="border-2 rounded-2xl border-white p-2"
          placeholder="Movie Description"
          name="description"
          onChange={onChangeHandler}
        />
        <input
          className="border-2 rounded-2xl border-white p-2"
          placeholder="Generr"
          name="gener"
          onChange={onChangeHandler}
        />

        <select
          onChange={onChangeHandler}
          name="category"
          className="border-2 rounded-2xl border-white p-2"
        >
          <option className="text-white rounded-2xl bg-black w-[50%]">
            Select
          </option>

          <option className="text-white rounded-2xl bg-black w-[50%]">
            Trending now
          </option>
          <option className="text-white rounded-2xl bg-black">
            Only on netflix
          </option>
        </select>
        <input
          className="border-2 rounded-2xl border-white p-2"
          placeholder="Director"
          name="director"
          onChange={onChangeHandler}
        />
        <input
          className="border-2 rounded-2xl border-white p-2"
          placeholder="Cast"
          name="cast"
          onChange={onChangeHandler}
        />
        <label
          className="flex flex-col items-center
        gap-2"
        >
          <FaCloudUploadAlt />
          <p>upload Banner</p>
          <input
            onChange={onChangeHandler}
            name="bannerimage"
            className="hidden"
            type="file"
            placeholder="Banner"
          />
        </label>
        <label
          className="flex flex-col items-center
        gap-2"
        >
          <FaCloudUploadAlt />
          <p>upload Card</p>
          <input
            onChange={onChangeHandler}
            name="cardimage"
            className="hidden"
            type="file"
            placeholder="Card"
          />
        </label>
        <input
          className="border-2 rounded-2xl border-white p-2"
          placeholder="Video link"
          name="videolink"
          onChange={onChangeHandler}
        />
        <button className="bg-green-500 p-2 rounded-xl">Add</button>
      </form>
    </div>
  );
}

export default Addmovie;
