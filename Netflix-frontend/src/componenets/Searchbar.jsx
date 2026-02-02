import React, { useState } from "react";
import { RxCross2 } from "react-icons/rx";
import { FaSearch } from "react-icons/fa";
import { Authcontext } from "../contexts/Authcontext";
import SearchMovie from "./SearchMovie";

function Searchbar({ setUtility }) {
  const { searchResultsfunc } = Authcontext();

  const [query, setQuery] = useState("");

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    searchResultsfunc(value);
  };

  return (
    <div className="flex absolute border-2 border-red-800 rounded-sm justify-center right-63 items-center gap-1 bg-black p-2">
      <p className="mr-2">
        <FaSearch />
      </p>
      <input
        onChange={handleChange}
        className=" outline-none"
        placeholder="Serach Movies & Series"
      />
      <p className="font-extrabold">
        <button
          onClick={() => setUtility((prev) => ({ ...prev, searchbox: false }))}
        >
          <RxCross2 />
        </button>
      </p>
      {query.trim() && <SearchMovie />}
    </div>
  );
}

export default Searchbar;
