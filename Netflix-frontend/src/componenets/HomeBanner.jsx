import React, { useEffect, useState } from "react";
import { Authcontext } from "../contexts/Authcontext";
import BannerDescription from "./BannerDescription";

function HomeBanner() {
  const { logedindata } = Authcontext();
  const [slide, setSlide] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setSlide((prev) => (prev + 1) % logedindata?.movie?.length);
        setFade(true);
      }, 300);
    }, 5000);

    return () => clearInterval(interval);
  }, [logedindata?.movie?.length]);

  return (
    <div className="relative bottom-20">
      <img
        className={`w-full h-full transition-opacity duration-500 ${
          fade ? "opacity-100" : "opacity-0"
        }`}
        src={logedindata?.movie[slide]?.bannerimage}
        alt="Banner"
      />
      <BannerDescription bannerData={logedindata?.movie[slide]} />
    </div>
  );
}

export default HomeBanner;
