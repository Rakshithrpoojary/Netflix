import { createContext, useContext, useEffect, useState } from "react";
import React from "react";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const auth = createContext();

function AuthcontextProvider({ children }) {
  const [logedindata, setLogedindata] = useState();
  const [serachResults, setSerachResults] = useState([]);
  const [showDetails, setShowDetails] = useState({ show: false, movie: {} });

  const nav = useNavigate();
  const registerUser = async (e, formdata) => {
    e.preventDefault();
    try {
      const obj = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(formdata),
      };
      const response = await fetch(
        "http://localhost:3000/api/user/register",
        obj
      );
      const data = await response.json();
      if (response.ok) {
        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
      console.log("RES", data);
    } catch (error) {
      toast.error("Network error");
    }
  };
  useEffect(() => {
    const getdata = async () => {
      try {
        const obj = {
          method: "GET",
          credentials: "include",
        };
        const response = await fetch(
          "http://localhost:3000/api/user/getuser",
          obj
        );
        const data = await response.json();
        if (response.ok) {
          setLogedindata(data.data);
          console.log("User", data);
        }
      } catch (error) {}
    };
    getdata();
  }, []);
  const loginUser = async (e, formdata) => {
    e.preventDefault();
    try {
      const obj = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(formdata),
      };
      const response = await fetch("http://localhost:3000/api/user/login", obj);
      const data = await response.json();
      if (response.ok) {
        console.log(data.data);
        toast.success(data.message);
        setLogedindata(data.data);
        nav("/home");
      } else {
        toast.error(data.message);
      }
      console.log("RES", data);
    } catch (error) {
      toast.error("Network error");
    }
  };
  const logoutUser = async () => {
    try {
      const obj = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
      };
      const response = await fetch(
        "http://localhost:3000/api/user/logout",
        obj
      );
      const data = await response.json();
      if (response.ok) {
        toast.success(data.message);
        nav("/");
      } else {
        toast.error(data.message);
      }
      console.log("RES", data);
    } catch (error) {
      toast.error("Network error");
    }
  };

  const addMovie = async (e, movies) => {
    e.preventDefault();
    const formdata = new FormData();
    formdata.append("moviename", movies.moviename);
    formdata.append("description", movies.description);
    formdata.append("gener", movies.gener);
    formdata.append("director", movies.director);
    formdata.append("cast", movies.cast);
    formdata.append("bannerimage", movies.bannerimage);
    formdata.append("cardimage", movies.cardimage);
    formdata.append("category", movies.category);
    formdata.append("videolink", movies.videolink);

    try {
      const obj = {
        method: "POST",
        credentials: "include",
        body: formdata,
      };
      const response = await fetch(
        "http://localhost:3000/api/user/addmovie",
        obj
      );
      const data = await response.json();
      if (response.ok) {
        toast.success(data.message);
        setLogedindata(data.data);
      } else {
        toast.error(data.message);
      }
      console.log("movie added", data);
    } catch (error) {
      toast.error("Network error");
    }
  };
  const searchResultsfunc = (data) => {
    setSerachResults(
      logedindata.movie.filter((value) =>
        value.moviename.toLowerCase().includes(data.toLowerCase())
      )
    );
  };
  return (
    <auth.Provider
      value={{
        registerUser,
        loginUser,
        logedindata,
        logoutUser,
        addMovie,
        setShowDetails,
        showDetails,
        searchResultsfunc,
        serachResults,
      }}
    >
      {/* {logedindata ? children : "Loading"} */}
      {children}
    </auth.Provider>
  );
}
export const Authcontext = () => useContext(auth);
export default AuthcontextProvider;
