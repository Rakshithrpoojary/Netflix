import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <div className="w-full flex flex-col items-center text-white justify-center py-4">
      <div className="flex flex-wrap  gap-20 font-semibold  ">
        <div className="flex flex-col gap-4">
          <Link>Audio Description</Link>
          <Link>Investor Relations</Link>
          <Link>Leagal Notices</Link>
        </div>
        <div className="flex flex-col gap-4  ">
          <Link>Help Center</Link>
          <Link>Jobs</Link>
          <Link>Cookie Preferences</Link>
        </div>
        <div className="flex flex-col gap-4    ">
          <Link>Gift Cards</Link>
          <Link>Terms of Use</Link>
          <Link>Corporate Informations</Link>
        </div>
        <div className="flex flex-col gap-4  ">
          <Link>Media Center</Link>
          <Link>Privecy</Link>
          <Link>Contact US</Link>
        </div>
      </div>
      <p className="mt-4 relative right-70 ">@copyright reserve to rakshith</p>
    </div>
  );
}

export default Footer;
