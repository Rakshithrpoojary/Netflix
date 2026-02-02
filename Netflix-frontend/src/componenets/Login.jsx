import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Authcontext } from "../contexts/Authcontext";

function Login() {
  const { loginUser } = Authcontext();
  const [login, setlogindata] = useState({
    email: "",
    password: "",
  });
  const onChangeHandler = (e) => {
    const { name, value } = e.target;
    setlogindata((prev) => ({ ...prev, [name]: value }));
  };
  return (
    <div className="fixed top-0 left-0 w-screen h-screen bg-black/75">
      <div className="bg-black/65 flex flex-col w-[30%] justify-self-center items-center justify-around h-110 p-10 text-white rounded-xl relative top-10">
        <form
          onSubmit={(e) => loginUser(e, login)}
          className="flex w-full flex-col gap-3.5"
        >
          <h1 className="font-bold text-2xl">Sign In</h1>
          <input
            className="bg-[#2D2D2D] p-3 w-full rounded-md"
            placeholder="Email"
            name="email"
            onChange={onChangeHandler}
          />

          <input
            className="bg-[#2D2D2D] p-3 w-full rounded-md"
            placeholder="password"
            name="password"
            onChange={onChangeHandler}
          />

          <button className="bg-red-800 p-3 w-full rounded-md">Sign in</button>
        </form>

        <div className="flex justify-between font-serif  w-full -mt-5">
          <div className="text-sm">
            <input type="checkbox" id="Rememberme" />
            <label htmlFor="Rememberme"> Remember Me</label>
          </div>
          <p className="text-sm">Need help?</p>
        </div>
        <p className="relative right-13 text-sm font-serif">
          New to Netflix?
          <Link className="font-bold" to="/signup">
            {" "}
            Sign Up Now
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
