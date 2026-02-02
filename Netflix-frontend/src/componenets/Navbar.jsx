import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaSearch } from "react-icons/fa";
import { IoMdNotificationsOutline, IoMdArrowDropdown } from "react-icons/io";
import { Authcontext } from "../contexts/Authcontext";
import AccountDropdown from "./AccountDropdown";
import { MdOutlineArrowDropUp } from "react-icons/md";
import { GiHamburgerMenu } from "react-icons/gi";
import Addmovie from "./Addmovie";
import Searchbar from "./Searchbar";

function Navbar() {
  const { logedindata } = Authcontext();
  const [utility, setUtility] = useState({
    dropdown: false,
    addmovie: false,
    isScrolled: false,
    searchbox: false,
  });

  const dropdownref = useRef();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 200) {
        setUtility((prev) => ({ ...prev, isScrolled: true }));
      } else {
        setUtility((prev) => ({ ...prev, isScrolled: false }));
      }
    };
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div
      className={`sticky top-0 z-50  w-full flex justify-between font-semibold bg-black ${
        utility.isScrolled && "bg-black"
      } p-5 text-white`}
    >
      <p className="block lg:hidden">
        <GiHamburgerMenu />
      </p>
      <div className="hidden  lg:flex gap-3 items-center">
        <Link to="/home">
          <img className="w-30" src="logo.png" />
        </Link>
        <Link to="/home">Home</Link>
        <Link>TV Programmers</Link>
        <Link>Films</Link>
        <Link>Originals</Link>
        <Link>Recently Added</Link>
        <Link>My list</Link>
      </div>
      <div className=" hidden lg:flex items-center gap-5 text-white">
        {utility.searchbox ? (
          <Searchbar setUtility={setUtility} />
        ) : (
          <button
            onClick={() => setUtility((prev) => ({ ...prev, searchbox: true }))}
          >
            <FaSearch />
          </button>
        )}
        {logedindata?.role === "admin" && (
          <button
            onClick={() => setUtility((prev) => ({ addmovie: !prev.addmovie }))}
          >
            Add
          </button>
        )}
        <p>KIDS</p>
        <IoMdNotificationsOutline />

        <div ref={dropdownref} className="flex items-center gap-1">
          <button
            onClick={() =>
              setUtility((prev) => ({ ...prev, dropdown: !prev.dropdown }))
            }
          >
            Account
          </button>
          {utility.dropdown ? <MdOutlineArrowDropUp /> : <IoMdArrowDropdown />}
        </div>
      </div>

      {utility.dropdown && <AccountDropdown setUtility={setUtility} />}
      {utility.addmovie && <Addmovie setUtility={setUtility} />}
    </div>
  );
}

export default Navbar;
