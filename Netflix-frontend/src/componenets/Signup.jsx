import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Authcontext } from "../contexts/Authcontext";

function Signup() {
  const { registerUser } = Authcontext();
  const [userdata, setuserdata] = useState({
    name: "",
    email: "",
    password: "",
  });
  const onChangeHandler = (e) => {
    const { name, value } = e.target;
    setuserdata((prev) => ({ ...prev, [name]: value }));
  };
  return (
    <div className="fixed top-0 left-0 w-screen h-screen bg-black/75">
      <div className="bg-black/65 flex flex-col w-[30%] justify-self-center items-center justify-around h-110 p-10 text-white rounded-xl relative top-10">
        <form
          onSubmit={(e) => registerUser(e, userdata)}
          className="flex w-full flex-col gap-3.5"
        >
          <h1 className="font-bold text-2xl">Sign Up</h1>
          <input
            className="bg-[#2D2D2D] p-3 w-full rounded-md"
            placeholder="Name"
            name="name"
            onChange={onChangeHandler}
          />
          <input
            className="bg-[#2D2D2D] p-3 w-full rounded-md"
            placeholder="Email"
            name="email"
            onChange={onChangeHandler}
          />

          <input
            className="bg-[#2D2D2D] p-3 w-full rounded-md"
            placeholder="Password"
            name="password"
            onChange={onChangeHandler}
          />

          <button className="bg-red-800 p-3 w-full rounded-md">Sign up</button>
        </form>

        <div className="flex justify-between font-serif  w-full -mt-2.5">
          <div className="text-sm">
            <input type="checkbox" id="Rememberme" />
            <label htmlFor="Rememberme"> Remember Me</label>
          </div>
          <p className="text-sm">Need help?</p>
        </div>
        <p className="relative right-10 font-serif text-sm">
          Already have account?
          <Link className="font-bold" to="/">
            {" "}
            Sign In Now
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;
