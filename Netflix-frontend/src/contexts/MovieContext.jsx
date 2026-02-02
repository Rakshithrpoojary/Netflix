import { createContext, useContext, useState } from "react";
import React from "react";
import { toast } from "react-hot-toast";

const movie = createContext();

function MoviecontextProvider({ children }) {
  const [movies, setMovies] = useState();

  const addMovie = async (formdata) => {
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
        setMovies(data.data);
      } else {
        toast.error(data.message);
      }
      console.log("movie added", data);
    } catch (error) {
      toast.error("Network error");
    }
  };

  return (
    <movie.Provider value={{ addMovie, movies }}>{children}</movie.Provider>
  );
}
export const Moviecontext = () => useContext(movie);
export default MoviecontextProvider;
