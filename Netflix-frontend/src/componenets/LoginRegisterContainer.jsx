import React from "react";
import { Outlet } from "react-router-dom";

function LoginRegisterContainer() {
  return (
    <div className="bg-[url('netflix-banner.jpg')] bg-cover bg-center h-screen">
      <img
        src="logo.png"
        className="w-40 bg-none relative z-50 left-25 top-6"
      />
      <Outlet />
    </div>
  );
}

export default LoginRegisterContainer;
